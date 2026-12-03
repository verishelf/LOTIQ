'use client';

import Link from 'next/link';
import { FormEvent, Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Loader2, LockKeyhole } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

const plans = { essentials: 'Essentials', growth: 'Growth', group: 'Group' } as const;
type Plan = keyof typeof plans;
const pendingPlanKey = 'lotiq_pending_plan';

function SignupForm() {
  const searchParams = useSearchParams();
  const requestedPlan = searchParams.get('plan') as Plan | null;
  const plan: Plan = requestedPlan && requestedPlan in plans ? requestedPlan : 'growth';
  const [form, setForm] = useState({ fullName: '', dealershipName: '', email: '', password: '' });
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [message, setMessage] = useState('');
  const started = useRef(false);
  const update = (key: string, value: string) => setForm(current => ({ ...current, [key]: value }));

  async function startCheckout(accessToken: string, checkoutPlan: Plan) {
    if (started.current) return;
    started.current = true; setBusy(true); setError('');
    const response = await fetch('/api/stripe/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` }, body: JSON.stringify({ plan: checkoutPlan }) });
    const checkout = await response.json();
    if (!response.ok || !checkout.url) { started.current = false; setError(checkout.error || 'Your account is ready, but checkout could not be started.'); setBusy(false); return; }
    window.localStorage.removeItem(pendingPlanKey);
    window.location.assign(checkout.url);
  }

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      const pendingPlan = (window.localStorage.getItem(pendingPlanKey) as Plan | null) || plan;
      if (session && pendingPlan && pendingPlan in plans) startCheckout(session.access_token, pendingPlan);
    });
  }, [plan]);

  async function createAccount(event: FormEvent) {
    event.preventDefault(); setError(''); setMessage('');
    if (!supabase || !isSupabaseConfigured) { setError('Supabase is not configured for this deployment.'); return; }
    setBusy(true); window.localStorage.setItem(pendingPlanKey, plan);
    const { data, error: signUpError } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { emailRedirectTo: `${window.location.origin}/signup?plan=${plan}`, data: { full_name: form.fullName, dealership_name: form.dealershipName } } });
    if (signUpError) { window.localStorage.removeItem(pendingPlanKey); setError(signUpError.message); setBusy(false); return; }
    if (!data.session || !data.user) { setMessage('Check your email to confirm your account. After confirmation, LOTIQ will continue you to Stripe Checkout automatically.'); setBusy(false); return; }
    await startCheckout(data.session.access_token, plan);
  }

  return <main className="login-page"><div className="login-wrap"><Link className="brand" href="/" style={{ justifyContent: 'center', marginBottom: 35 }}><span className="brand-mark">LQ</span> LOTIQ</Link><div className="card login-card"><div className="eyebrow">Start your workspace</div><h1>Create your account</h1><p className="login-copy">Set up your dealership workspace before starting the {plans[plan]} subscription.</p>{busy && !error && <div className="auth-message">{started.current ? 'Opening secure Stripe Checkout…' : 'Waiting for email confirmation…'}</div>}<form onSubmit={createAccount}><label>Your name</label><input className="input" value={form.fullName} onChange={e => update('fullName', e.target.value)} placeholder="Paco Posada" autoComplete="name" required/><label>Dealership or group name</label><input className="input" value={form.dealershipName} onChange={e => update('dealershipName', e.target.value)} placeholder="LOTIQ Dealership" autoComplete="organization" required/><label>Work email</label><input className="input" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@dealership.com" type="email" autoComplete="email" required/><label>Password</label><input className="input" value={form.password} onChange={e => update('password', e.target.value)} placeholder="At least 8 characters" type="password" autoComplete="new-password" minLength={8} required/>{error && <div className="auth-error">{error}</div>}{message && <div className="auth-message">{message}</div>}<button className="primary-btn login-submit" type="submit" disabled={busy}>{busy ? <><Loader2 className="spin" size={14}/> {started.current ? 'Opening checkout…' : 'Check your email…'}</> : <>Continue to secure checkout <ArrowRight size={14}/></>}</button></form><div className="login-divider"><span>{plans[plan]} · dealership workspace</span></div><div className="login-security"><LockKeyhole size={14}/> Secure account creation by Supabase Auth</div></div><p className="login-legal">Already have an account? <Link href={`/login?plan=${plan}`}>Sign in</Link>. By continuing, you agree to LOTIQ’s Terms and Privacy Policy.</p></div></main>;
}

export default function SignupPage() { return <Suspense fallback={<main className="auth-status">Loading signup…</main>}><SignupForm /></Suspense>; }
