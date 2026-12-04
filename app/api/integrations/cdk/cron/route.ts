import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { CDK_PROVIDER, runCdkLeadSync } from '../../../../../lib/integrations/cdk-sync';
import { createServiceRoleClient } from '../../../../../lib/integrations/server-auth';

export const runtime = 'nodejs';

function hasValidCronSecret(request: Request, secret: string) {
  const provided = request.headers.get('authorization') || '';
  const expected = `Bearer ${secret}`;
  const actualBytes = Buffer.from(provided);
  const expectedBytes = Buffer.from(expected);
  return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes);
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return NextResponse.json({ error: 'Scheduled sync is not configured.' }, { status: 503 });
  if (!hasValidCronSecret(request, secret)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  const admin = createServiceRoleClient();
  if (!admin) return NextResponse.json({ error: 'Server-side Supabase configuration is incomplete.' }, { status: 503 });

  let offset = 0;
  let processed = 0;
  let failed = 0;
  const pageSize = 25;
  while (true) {
    const { data: connections, error } = await admin
      .from('integration_connections')
      .select('id,dealership_id,subscription_id,last_successful_sync_at')
      .eq('provider', CDK_PROVIDER)
      .eq('status', 'connected')
      .order('id', { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) return NextResponse.json({ error: 'Could not load active CDK CRM connections.' }, { status: 500 });
    if (!connections?.length) break;

    for (const connection of connections) {
      try {
        await runCdkLeadSync(admin, connection, null);
        processed += 1;
      } catch {
        // The sync runner persists a safe per-dealership error; continue the daily batch for other dealers.
        failed += 1;
      }
    }

    if (connections.length < pageSize) break;
    offset += pageSize;
  }

  return NextResponse.json({ success: failed === 0, connectionsSynced: processed, connectionsFailed: failed });
}
