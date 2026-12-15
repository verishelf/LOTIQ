import { NextResponse } from 'next/server';
import { authorizeDashboardRequest } from '../../../../lib/integrations/server-auth';
import { CDK_PROVIDER } from '../../../../lib/integrations/cdk-sync';
import { fortellisCredentialsConfigured, FortellisError, searchFortellisLeads } from '../../../../lib/integrations/fortellis';
import { canManageIntegration } from '../../../../lib/integrations/access-policy';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const auth = await authorizeDashboardRequest(request);
  if (!auth.ok) return auth.response;
  const { admin, dealershipId, role } = auth.context;

  const { data: connection, error } = await admin
    .from('integration_connections')
    .select('status,last_successful_sync_at,last_sync_record_count,last_error,updated_at')
    .eq('dealership_id', dealershipId)
    .eq('provider', CDK_PROVIDER)
    .maybeSingle();
  if (error) return NextResponse.json({ error: 'Could not load CDK CRM connection status.' }, { status: 500 });

  const { data: latestRun } = await admin
    .from('integration_sync_runs')
    .select('status,records_processed,error_message,started_at,completed_at')
    .eq('dealership_id', dealershipId)
    .eq('provider', CDK_PROVIDER)
    .order('started_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  return NextResponse.json({
    credentialsConfigured: fortellisCredentialsConfigured(),
    automationSecretConfigured: Boolean(process.env.CRON_SECRET?.trim()),
    canManage: canManageIntegration(role),
    connection: connection || null,
    latestRun: latestRun || null,
  });
}

export async function POST(request: Request) {
  const auth = await authorizeDashboardRequest(request, true);
  if (!auth.ok) return auth.response;
  const { admin, dealershipId, userId } = auth.context;

  let subscriptionId = '';
  try {
    const body = await request.json();
    subscriptionId = typeof body?.subscriptionId === 'string' ? body.subscriptionId.trim() : '';
  } catch {
    return NextResponse.json({ error: 'Enter the active Fortellis Subscription ID for this dealership.' }, { status: 400 });
  }
  if (!subscriptionId || subscriptionId.length > 250 || /[\r\n]/.test(subscriptionId)) {
    return NextResponse.json({ error: 'Enter a valid Fortellis Subscription ID.' }, { status: 400 });
  }
  if (!fortellisCredentialsConfigured()) {
    return NextResponse.json({ error: 'Fortellis app credentials have not been configured on the server yet.' }, { status: 503 });
  }

  try {
    // Verify the app token, Subscription ID, and active lead-search permission before saving Connected state.
    await searchFortellisLeads(subscriptionId, new Date(Date.now() - 60_000).toISOString(), 1, 1);
  } catch (error) {
    const failure = error instanceof FortellisError
      ? error
      : new FortellisError('Could not verify this Fortellis subscription. Try again later.', 502);
    return NextResponse.json({ error: failure.message }, { status: failure.statusCode });
  }

  const now = new Date().toISOString();
  const { error } = await admin.from('integration_connections').upsert({
    dealership_id: dealershipId,
    provider: CDK_PROVIDER,
    status: 'connected',
    subscription_id: subscriptionId,
    connected_by: userId,
    last_error: null,
    updated_at: now,
  }, { onConflict: 'dealership_id,provider' });
  if (error) return NextResponse.json({ error: 'The Fortellis subscription was verified, but LOTIQ could not save the connection.' }, { status: 500 });

  return NextResponse.json({ connected: true, verifiedAt: now });
}

export async function DELETE(request: Request) {
  const auth = await authorizeDashboardRequest(request, true);
  if (!auth.ok) return auth.response;
  const { admin, dealershipId } = auth.context;

  const { error } = await admin
    .from('integration_connections')
    .update({ status: 'disconnected', subscription_id: null, last_error: null, updated_at: new Date().toISOString() })
    .eq('dealership_id', dealershipId)
    .eq('provider', CDK_PROVIDER);
  if (error) return NextResponse.json({ error: 'Could not disconnect CDK CRM.' }, { status: 500 });
  return NextResponse.json({ disconnected: true });
}
