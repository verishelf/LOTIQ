'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const paidStatuses = new Set(['active', 'trialing']);
const billingBypassEmails = new Set(['frankposada4@icloud.com']);

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      setReady(true);
      return;
    }
    let mounted = true;
    let checking = false;
    const client = supabase;

    async function checkAccess(session: { user: { id: string; email?: string | null } } | null) {
      if (!session) {
        router.replace('/login');
        return;
      }
      if (checking) return;
      checking = true;
      if (billingBypassEmails.has(session.user.email?.toLowerCase() || '')) {
        setReady(true);
        return;
      }
      const { data, error } = await client
        .from('profiles')
        .select('dealership_id,dealerships(billing_status,billing_plan)')
        .eq('id', session.user.id)
        .maybeSingle();
      checking = false;
      if (!mounted) return;
      const dealership = Array.isArray((data as any)?.dealerships) ? (data as any)?.dealerships?.[0] : (data as any)?.dealerships;
      if (error || !data?.dealership_id || !dealership || !paidStatuses.has(dealership.billing_status)) {
        const plan = dealership?.billing_plan || 'growth';
        router.replace(`/billing/required?plan=${encodeURIComponent(plan)}`);
        return;
      }
      setReady(true);
    }

    client.auth.getSession().then(({ data }) => checkAccess(data.session as { user: { id: string; email?: string | null } } | null));
    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      checkAccess(session as { user: { id: string; email?: string | null } } | null);
    });
    return () => { mounted = false; listener.subscription.unsubscribe(); };
  }, [router]);

  if (!isSupabaseConfigured) return <div className="auth-status">Supabase is not configured. Add the public environment variables to continue.</div>;
  if (!ready) return <div className="auth-status">Verifying your LOTIQ subscription…</div>;
  return <>{children}</>;
}
