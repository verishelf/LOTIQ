import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { supabasePublishableKey, supabaseUrl } from '../supabase';
import { canManageIntegration, hasIntegrationBillingAccess } from './access-policy';

type DashboardContext = {
  admin: SupabaseClient;
  dealershipId: string;
  role: string;
  userId: string;
};

type DashboardAuthResult =
  | { ok: true; context: DashboardContext }
  | { ok: false; response: NextResponse };

export function createServiceRoleClient(): SupabaseClient | null {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey || !supabaseUrl) return null;
  return createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export async function authorizeDashboardRequest(request: Request, managerOnly = false): Promise<DashboardAuthResult> {
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return { ok: false, response: NextResponse.json({ error: 'Sign in is required.' }, { status: 401 }) };
  if (!supabaseUrl || !supabasePublishableKey) {
    return { ok: false, response: NextResponse.json({ error: 'Dashboard authentication is not configured.' }, { status: 503 }) };
  }

  const authClient = createClient(supabaseUrl, supabasePublishableKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !authData.user) {
    return { ok: false, response: NextResponse.json({ error: 'Your session is invalid or expired. Sign in again.' }, { status: 401 }) };
  }

  const admin = createServiceRoleClient();
  if (!admin) {
    return { ok: false, response: NextResponse.json({ error: 'Server-side Supabase configuration is incomplete.' }, { status: 503 }) };
  }
  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('dealership_id,role,dealerships(billing_status)')
    .eq('id', authData.user.id)
    .maybeSingle();
  if (profileError) {
    return { ok: false, response: NextResponse.json({ error: 'Could not load the dealership workspace.' }, { status: 500 }) };
  }
  if (!profile?.dealership_id) {
    return { ok: false, response: NextResponse.json({ error: 'Your account is not linked to a dealership workspace.' }, { status: 403 }) };
  }

  const dealership = Array.isArray(profile.dealerships) ? profile.dealerships[0] : profile.dealerships;
  if (!hasIntegrationBillingAccess(dealership?.billing_status, authData.user.email)) {
    return { ok: false, response: NextResponse.json({ error: 'An active LOTIQ subscription is required to use dashboard integrations.' }, { status: 402 }) };
  }

  const role = String(profile.role || '').toLowerCase();
  if (managerOnly && !canManageIntegration(role)) {
    return { ok: false, response: NextResponse.json({ error: 'Only dealership owners, admins, or managers can manage CRM connections.' }, { status: 403 }) };
  }

  return {
    ok: true,
    context: { admin, dealershipId: profile.dealership_id, role, userId: authData.user.id },
  };
}
