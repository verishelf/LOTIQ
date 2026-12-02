'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      setReady(true);
      return;
    }
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace('/login');
      else if (mounted) setReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace('/login');
      else if (mounted) setReady(true);
    });
    return () => { mounted = false; listener.subscription.unsubscribe(); };
  }, [router]);

  if (!isSupabaseConfigured) return <div className="auth-status">Supabase is not configured. Add the public environment variables to continue.</div>;
  if (!ready) return <div className="auth-status">Loading secure workspace…</div>;
  return <>{children}</>;
}
