'use client';

import Link from 'next/link';
import { FormEvent, Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Loader2, LockKeyhole } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

const plans = { essentials: 'Essentials', growth: 'Growth', group: 'Group' } as const;
type Plan = keyof typeof plans;

function SignupForm() {
  const searchParams = useSearchParams();
  const requestedPlan = searchParams.get('plan') as Plan | null;
  const plan: Plan = requestedPlan && requestedPlan in plans ? requestedPlan : 'growth';
  const [form, setForm] = useState({ fullName: '', dealershipName: '', email: '', password: '' });
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [message, setMessage] = useState('');
  const update = (key: string, value: string) => setForm(current => ({ ...current, [key]: value }));

  async function createAccount(event: FormEvent) {
    event.preventDefault(); setError(''); setMessage('');
    if (!supabase || !isSupabaseConfigured) { setError('Supabase is not configured for this deployment.'); return; }
    setBusy(true);
    const { data, error: signUpError } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { full_name: form.fullName, dealership_name: form.dealershipName } } });
    if (signUpError) { setError(signUpError.message); setBusy(false); return; }
    if (!data.session || !data.user) { setMessage('Check your email to confirm your account. After confirmation, sign in and your dealership workspace will be ready.'); setBusy(false); return; }
    const session = data.session;
    const response = await fetch('/api/stripe/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ plan }) });
    const checkout = await response.json();
    if (!response.ok || !checkout.url) { setError(checkout.error || 'Account created, but checkout could not be started. Sign in and try again.'); setBusy(false); return; }
    window.location.assign(checkout.url);
  }

  return <main className="login-page"><div className="login-wrap"><Link className="brand" href="/" style={{ justifyContent: 'center', marginBottom: 35 }}><span className="brand-mark">LQ</span> LOTIQ</Link><div className="card login-card"><div className="eyebrow">Start your workspace</div><h1>Create your account</h1><p className="login-copy">Set up your dealership workspace before starting the {plans[plan]} subscription.</p><form onSubmit={createAccount}><label>Your name</label><input className="input" value={form.fullName} onChange={e => update('fullName', e.target.value)} placeholder="Paco Posada" autoComplete="name" required/><label>Dealership or group name</label><input className="input" value={form.dealershipName} onChange={e => update('dealershipName', e.target.value)} placeholder="LOTIQ Dealership" autoComplete="organization" required/><label>Work email</label><input className="input" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@dealership.com" type="email" autoComplete="email" required/><label>Password</label><input className="input" value={form.password} onChange={e => update('password', e.target.value)} placeholder="At least 8 characters" type="password" autoComplete="new-password" minLength={8} required/>{error && <div className="auth-error">{error}</div>}{message && <div className="auth-message">{message}</div>}<button className="primary-btn login-submit" type="submit" disabled={busy}>{busy ? <><Loader2 className="spin" size={14}/> Creating workspace…</> : <>Continue to secure checkout <ArrowRight size={14}/></>}</button></form><div className="login-divider"><span>{plans[plan]} · dealership workspace</span></div><div className="login-security"><LockKeyhole size={14}/> Secure account creation by Supabase Auth</div></div><p className="login-legal">Already have an account? <Link href={`/login?plan=${plan}`}>Sign in</Link>. By continuing, you agree to LOTIQ’s Terms and Privacy Policy.</p></div></main>;
}

export default function SignupPage() { return <Suspense fallback={<main className="auth-status">Loading signup…</main>}><SignupForm /></Suspense>; }
