import { NextResponse } from 'next/server';
import { CDK_PROVIDER, runCdkLeadSync } from '../../../../../lib/integrations/cdk-sync';
import { authorizeDashboardRequest } from '../../../../../lib/integrations/server-auth';
import { FortellisError } from '../../../../../lib/integrations/fortellis';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const auth = await authorizeDashboardRequest(request, true);
  if (!auth.ok) return auth.response;
  const { admin, dealershipId, userId } = auth.context;

  const { data: connection, error } = await admin
    .from('integration_connections')
    .select('id,dealership_id,subscription_id,last_successful_sync_at,status')
    .eq('dealership_id', dealershipId)
    .eq('provider', CDK_PROVIDER)
    .maybeSingle();
  if (error) return NextResponse.json({ error: 'Could not load the CDK CRM connection.' }, { status: 500 });
  if (!connection || connection.status !== 'connected') {
    return NextResponse.json({ error: 'Connect and verify CDK CRM in Settings before syncing.' }, { status: 409 });
  }

  try {
    const result = await runCdkLeadSync(admin, connection, userId);
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    const failure = error instanceof FortellisError
      ? error
      : new FortellisError('CDK CRM sync failed. Try again later.', 500);
    return NextResponse.json({ error: failure.message }, { status: failure.statusCode });
  }
}
