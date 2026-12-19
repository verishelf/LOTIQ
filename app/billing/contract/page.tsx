'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { ArrowRight, Loader2, LockKeyhole } from 'lucide-react';
import { supabase } from '../../../lib/supabase';

const plans = { essentials: 'Essentials', growth: 'Growth', group: 'Group' } as const;
type Plan = keyof typeof plans;
const contractVersion = '2026-12-18';

function ContractContent() {
  const params = useSearchParams();
  const requestedPlan = params.get('plan') as Plan | null;
  const plan: Plan = requestedPlan && requestedPlan in plans ? requestedPlan : 'growth';
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    supabase?.auth.getSession().then(({ data: { session } }) => {
      if (!session) { window.location.assign(`/login?plan=${plan}`); return; }
      setEmail(session.user.email || '');
      setSessionReady(true);
    });
  }, [plan]);

  async function continueToStripe() {
    if (!accepted || !supabase) return;
    setBusy(true); setError('');
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { window.location.assign(`/login?plan=${plan}`); return; }
    const response = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ plan, contractAccepted: true, contractVersion, contractAcceptedAt: new Date().toISOString() }),
    });
    const result = await response.json();
    if (!response.ok || !result.url) { setError(result.error || 'Unable to start secure checkout.'); setBusy(false); return; }
    window.localStorage.removeItem('lotiq_pending_plan');
    window.location.assign(result.url);
  }

  return <main className="login-page"><div className="login-wrap contract-wrap"><Link className="brand" href="/" style={{ justifyContent: 'center', marginBottom: 35 }}><span className="brand-mark">LQ</span> LOTIQ</Link><div className="card login-card contract-card"><div className="eyebrow">Step 2 · customer agreement</div><h1>Review before Stripe checkout</h1><p className="login-copy">You are starting the {plans[plan]} plan. Read the <Link href="/legal/saas-agreement" target="_blank">LOTIQ SaaS agreement</Link> before continuing.</p><div className="contract-summary"><strong>{plans[plan]} subscription</strong><span>Account: {email || 'Loading account…'}</span><span>Agreement version: {contractVersion}</span></div>{error && <div className="auth-error" role="alert">{error}</div>}<label className="contract-consent"><input type="checkbox" checked={accepted} onChange={event => setAccepted(event.target.checked)} disabled={!sessionReady || busy}/><span>I have read and agree to the LOTIQ SaaS agreement for this subscription. I understand the agreement is recorded with my Stripe checkout.</span></label><button className="primary-btn login-submit" type="button" onClick={continueToStripe} disabled={!accepted || !sessionReady || busy}>{busy ? <><Loader2 className="spin" size={14}/> Opening Stripe checkout…</> : <>Accept agreement and continue <ArrowRight size={14}/></>}</button><Link className="secondary-btn contract-cancel" href="/#pricing">Cancel</Link><div className="login-security"><LockKeyhole size={14}/> Payment details are entered and confirmed on Stripe.</div></div><p className="login-legal">This is a checkout agreement template. Have counsel review the final contracting entity, governing law, privacy terms, and liability provisions.</p></div></main>;
}

export default function ContractPage() { return <Suspense fallback={<main className="auth-status">Loading agreement…</main>}><ContractContent/></Suspense>; }
