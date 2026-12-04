import type { SupabaseClient } from '@supabase/supabase-js';
import { FortellisError, searchFortellisLeads, type FortellisLead } from './fortellis';

export const CDK_PROVIDER = 'fortellis_cdk_crm';
const PAGE_SIZE = 100;
const MAX_PAGES = 100;
const MAX_LOOKBACK_MS = 7 * 24 * 60 * 60 * 1000 - 2 * 60 * 1000;
const OVERLAP_MS = 5 * 60 * 1000;

type CdkConnection = {
  id: string;
  dealership_id: string;
  subscription_id: string | null;
  last_successful_sync_at?: string | null;
};

function safeString(value: unknown, maxLength = 250): string | null {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const text = String(value).trim();
  return text ? text.slice(0, maxLength) : null;
}

function safeTimestamp(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const time = Date.parse(value);
  return Number.isFinite(time) ? new Date(time).toISOString() : null;
}

function mapLead(dealershipId: string, lead: FortellisLead) {
  const activityId = safeString(lead.activityId);
  if (!activityId) return null;
  return {
    dealership_id: dealershipId,
    activity_id: activityId,
    lead_type: safeString(lead.leadType),
    source_created_at: safeTimestamp(lead.createdDate),
    source_up_type: safeString(lead.sourceUpType),
    source_name: safeString(lead.source),
    sub_source: safeString(lead.subSource),
    imported_at: new Date().toISOString(),
  };
}

export async function runCdkLeadSync(admin: SupabaseClient, connection: CdkConnection, startedBy: string | null) {
  if (!connection.subscription_id) throw new FortellisError('This CDK CRM connection has no Subscription ID. Reconfigure it in Settings.', 409);

  const startedAt = new Date();
  const maxLookbackStart = startedAt.getTime() - MAX_LOOKBACK_MS;
  const priorSuccess = connection.last_successful_sync_at ? Date.parse(connection.last_successful_sync_at) : NaN;
  const desiredStart = Number.isFinite(priorSuccess) ? priorSuccess - OVERLAP_MS : maxLookbackStart;
  const since = new Date(Math.max(desiredStart, maxLookbackStart)).toISOString();

  const staleBefore = new Date(startedAt.getTime() - 30 * 60 * 1000).toISOString();
  await admin.from('integration_sync_runs').update({
    status: 'failed',
    error_message: 'The sync did not complete before its running lock expired.',
    completed_at: startedAt.toISOString(),
  }).eq('dealership_id', connection.dealership_id)
    .eq('provider', CDK_PROVIDER)
    .eq('status', 'running')
    .lt('started_at', staleBefore);

  const { data: run, error: runInsertError } = await admin
    .from('integration_sync_runs')
    .insert({
      dealership_id: connection.dealership_id,
      provider: CDK_PROVIDER,
      status: 'running',
      window_start: since,
      started_by: startedBy,
    })
    .select('id')
    .single();

  if (runInsertError || !run?.id) {
    if (runInsertError?.code === '23505') throw new FortellisError('A CDK CRM sync is already running for this dealership.', 409);
    throw new FortellisError('Could not start a sync audit record. Check the LOTIQ database configuration.', 500);
  }

  let recordsProcessed = 0;
  try {
    let pageNumber = 1;
    let totalPages = 1;
    do {
      if (pageNumber > MAX_PAGES) throw new FortellisError('This sync exceeds the safe page limit. Contact LOTIQ support before retrying.', 413);
      const result = await searchFortellisLeads(connection.subscription_id, since, pageNumber, PAGE_SIZE);
      totalPages = Math.max(1, Number(result.totalPages) || 1);
      if (totalPages > MAX_PAGES) throw new FortellisError('This sync exceeds the safe page limit. Contact LOTIQ support before retrying.', 413);

      const rows = result.items.map(lead => mapLead(connection.dealership_id, lead)).filter((row): row is NonNullable<typeof row> => Boolean(row));
      if (rows.length) {
        const { error } = await admin
          .from('cdk_crm_leads')
          .upsert(rows, { onConflict: 'dealership_id,activity_id' });
        if (error) throw new FortellisError('Could not store the imported CDK CRM leads. Check the LOTIQ database configuration.', 500);
        recordsProcessed += rows.length;
      }
      pageNumber += 1;
    } while (pageNumber <= totalPages);

    const completedAt = new Date().toISOString();
    const { error: runUpdateError } = await admin
      .from('integration_sync_runs')
      .update({ status: 'succeeded', records_processed: recordsProcessed, completed_at: completedAt })
      .eq('id', run.id);
    if (runUpdateError) throw new FortellisError('Could not finalize the CDK CRM sync audit record.', 500);

    const { error: connectionUpdateError } = await admin
      .from('integration_connections')
      .update({
        last_successful_sync_at: startedAt.toISOString(),
        last_sync_record_count: recordsProcessed,
        last_error: null,
        updated_at: completedAt,
      })
      .eq('id', connection.id);
    if (connectionUpdateError) throw new FortellisError('Could not save the CDK CRM sync status.', 500);

    return { runId: run.id as string, since, recordsProcessed, completedAt };
  } catch (error) {
    const message = error instanceof FortellisError
      ? error.message
      : 'CDK CRM sync failed. Try again later.';
    const completedAt = new Date().toISOString();
    await admin.from('integration_sync_runs').update({
      status: 'failed',
      records_processed: recordsProcessed,
      error_message: message,
      completed_at: completedAt,
    }).eq('id', run.id);
    await admin.from('integration_connections').update({ last_error: message, updated_at: completedAt }).eq('id', connection.id);
    throw error instanceof FortellisError ? error : new FortellisError(message, 500);
  }
}
