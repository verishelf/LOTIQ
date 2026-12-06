'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowRight, Loader2, LockKeyhole } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

const checkoutPlans = ['essentials', 'growth', 'group'] as const;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setError('');
    setMessage('');
    if (!supabase || !isSupabaseConfigured) { setError('Supabase is not configured for this deployment.'); return; }
    setBusy(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      const plan = new URLSearchParams(window.location.search).get('plan');
      if (data.session && checkoutPlans.includes(plan as typeof checkoutPlans[number])) {
        const response = await fetch('/api/stripe/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` },
          body: JSON.stringify({ plan }),
        });
        const checkout = await response.json();
        if (!response.ok || !checkout.url) throw new Error(checkout.error || 'Unable to start secure checkout.');
        window.location.assign(checkout.url);
        return;
      }
      window.location.assign('/dashboard');
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : 'Unable to sign in. Please try again.');
      setBusy(false);
    }
  }

  async function resetPassword() {
    setError(''); setMessage('');
    if (!supabase) return;
    if (!email) { setError('Enter your work email first.'); return; }
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/login` });
    if (resetError) setError(resetError.message);
    else setMessage('If an account exists for that email, a reset link is on its way.');
  }

  return <main className="login-page"><div className="login-wrap"><Link className="brand" href="/" style={{ justifyContent: 'center', marginBottom: 35 }}><span className="brand-mark">LQ</span> LOTIQ</Link><div className="card login-card"><div className="eyebrow">Secure workspace access</div><h1>Welcome back</h1><p className="login-copy">Sign in to your dealership operations workspace.</p><form onSubmit={signIn}><label>Work email</label><input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@dealership.com" type="email" autoComplete="email" required/><label>Password</label><input className="input" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" type="password" autoComplete="current-password" required/><button type="button" className="forgot-link" onClick={resetPassword}>Forgot password?</button>{error && <div className="auth-error" role="alert">{error}</div>}{message && <div className="auth-message" role="status">{message}</div>}<button className="primary-btn login-submit" type="submit" disabled={busy}>{busy ? <><Loader2 className="spin" size={14}/> Signing in…</> : <>Sign in <ArrowRight size={14}/></>}</button></form><div className="login-divider"><span>Authorized accounts only</span></div><div className="login-security"><LockKeyhole size={14}/> Your session is secured by Supabase Auth</div></div><p className="login-legal">Need access? Contact your LOTIQ administrator. By continuing, you agree to LOTIQ’s Terms and Privacy Policy.</p></div></main>;
}
