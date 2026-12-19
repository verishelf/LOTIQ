'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, LockKeyhole, LogOut, X } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export type CheckoutPlan = 'essentials' | 'growth' | 'group';

const planNames: Record<CheckoutPlan, string> = {
  essentials: 'Essentials',
  growth: 'Growth',
  group: 'Group',
};
const contractVersion = '2026-12-18';

type Props = { plan: CheckoutPlan; onClose: () => void };

export default function CheckoutSignupModal({ plan, onClose }: Props) {
  const [form, setForm] = useState({ fullName: '', dealershipName: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [accountEmail, setAccountEmail] = useState('');
  const [contractAccepted, setContractAccepted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const continueButtonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(onClose);
  const busyRef = useRef(false);

  useEffect(() => { closeRef.current = onClose; }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    async function restoreSession() {
      try {
        if (supabase) {
          const { data: { session } } = await supabase.auth.getSession();
          if (!cancelled && session) {
            setAccessToken(session.access_token);
            setAccountEmail(session.user.email || '');
          }
        }
      } catch {
        // If session restoration fails, let the visitor create an account instead.
      } finally {
        if (!cancelled) setCheckingSession(false);
      }
    }
    void restoreSession();
    return () => { cancelled = true; };
  }, []);

  function markBusy(value: boolean) {
    busyRef.current = value;
    setBusy(value);
  }

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => modalRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (!busyRef.current) closeRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), a[href]');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  function update(key: keyof typeof form, value: string) {
    setForm(current => ({ ...current, [key]: value }));
  }

  async function startCheckout(token: string) {
    if (!contractAccepted) {
      setError('Review and accept the LOTIQ SaaS agreement before checkout.');
      return;
    }
    markBusy(true);
    setError('');
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ plan, contractAccepted: true, contractVersion, contractAcceptedAt: new Date().toISOString() }),
      });
      const checkout = await response.json();
      if (!response.ok || !checkout.url) throw new Error(checkout.error || 'Unable to start secure checkout.');
      window.location.assign(checkout.url);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : 'Unable to start secure checkout.');
      markBusy(false);
    }
  }

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    if (accessToken) {
      await startCheckout(accessToken);
      return;
    }
    if (!supabase || !isSupabaseConfigured) {
      setError('Account creation is not configured for this deployment.');
      return;
    }

    markBusy(true);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          emailRedirectTo: `${window.location.origin}/signup?plan=${plan}`,
          data: { full_name: form.fullName, dealership_name: form.dealershipName },
        },
      });
      if (signUpError) throw signUpError;
      if (!data.user) throw new Error('LOTIQ could not create your account. Please try again.');
      if (!data.session) {
        setAwaitingConfirmation(true);
        setMessage('Check your email and confirm your account. The confirmation link will return you to LOTIQ and continue to Stripe Checkout.');
        markBusy(false);
        return;
      }
      setAccessToken(data.session.access_token);
      setAccountEmail(data.user.email || form.email);
      setMessage('Account created. Opening secure Stripe Checkout…');
      await startCheckout(data.session.access_token);
    } catch (signupError) {
      setError(signupError instanceof Error ? signupError.message : 'Unable to create your account. Please try again.');
      markBusy(false);
    }
  }

  async function signOutFromModal() {
    if (!supabase) {
      setError('Unable to sign out right now. Please refresh and try again.');
      return;
    }

    markBusy(true);
    setError('');
    setMessage('');
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;
      setAccessToken('');
      setAccountEmail('');
      setMessage('You’re signed out. Create an account or sign in to continue to checkout.');
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : 'Unable to sign out. Please try again.');
    } finally {
      markBusy(false);
    }
  }

  function closeIfIdle() {
    if (!busyRef.current) closeRef.current();
  }

  return (
    <div className="signup-modal-overlay" onMouseDown={event => { if (event.target === event.currentTarget) closeIfIdle(); }}>
      <div className="signup-modal card" role="dialog" aria-modal="true" aria-labelledby="signup-modal-title" aria-describedby="signup-modal-description" ref={modalRef} tabIndex={-1}>
        <button className="signup-modal-close" type="button" aria-label="Close account creation" onClick={closeIfIdle} disabled={busy}><X size={18}/></button>
        <div className="eyebrow">{planNames[plan]} plan · secure checkout</div>
        <h2 id="signup-modal-title">{checkingSession ? 'Confirm your account' : accessToken ? 'Your LOTIQ account is ready' : 'Create your LOTIQ account'}</h2>
        <p className="signup-modal-copy" id="signup-modal-description">Confirm your LOTIQ account before checkout. New here? Create it below. Returning users can continue securely with their existing account.</p>

        {error && <div className="auth-error" role="alert">{error}</div>}
        {message && <div className="auth-message" role="status">{message}</div>}

        {checkingSession && <div className="auth-message" role="status"><Loader2 className="spin" size={14}/> Checking your LOTIQ account…</div>}

        <label className="contract-consent signup-contract-consent"><input type="checkbox" checked={contractAccepted} onChange={event => setContractAccepted(event.target.checked)} disabled={busy}/><span>I have read and agree to the <Link href="/legal/saas-agreement" target="_blank">LOTIQ SaaS agreement</Link> for this subscription.</span></label>

        {accessToken && !checkingSession && (
          <div className="signup-modal-existing">
            <div className="auth-message" role="status">{accountEmail ? <>Signed in as <strong>{accountEmail}</strong>. You don’t need to create another account.</> : 'Your LOTIQ account is ready. Continue to secure checkout.'}</div>
            <button ref={continueButtonRef} className="primary-btn login-submit" type="button" onClick={() => startCheckout(accessToken)} disabled={busy}>
              {busy ? <><Loader2 className="spin" size={14}/> Opening checkout…</> : <>Accept agreement and continue <ArrowRight size={14}/></>}
            </button>
            <button className="signup-modal-signout" type="button" onClick={signOutFromModal} disabled={busy}>
              <LogOut size={14}/> Log out
            </button>
          </div>
        )}

        {!awaitingConfirmation && !accessToken && !checkingSession && (
          <form className="signup-modal-form" onSubmit={createAccount}>
            <>
              <label htmlFor="signup-full-name">Your name</label>
              <input ref={firstInputRef} className="input" id="signup-full-name" value={form.fullName} onChange={event => update('fullName', event.target.value)} placeholder="Paco Posada" autoComplete="name" required disabled={busy}/>
              <label htmlFor="signup-dealership">Dealership or group name</label>
              <input className="input" id="signup-dealership" value={form.dealershipName} onChange={event => update('dealershipName', event.target.value)} placeholder="Your dealership" autoComplete="organization" required disabled={busy}/>
              <label htmlFor="signup-email">Work email</label>
              <input className="input" id="signup-email" type="email" value={form.email} onChange={event => update('email', event.target.value)} placeholder="you@dealership.com" autoComplete="email" required disabled={busy}/>
              <label htmlFor="signup-password">Password</label>
              <input className="input" id="signup-password" type="password" value={form.password} onChange={event => update('password', event.target.value)} placeholder="At least 8 characters" autoComplete="new-password" minLength={8} required disabled={busy}/>
            </>
            <button className="primary-btn login-submit" type="submit" disabled={busy || !contractAccepted}>
              {busy ? <><Loader2 className="spin" size={14}/> Creating account…</> : <>Accept agreement and continue <ArrowRight size={14}/></>}
            </button>
          </form>
        )}

        {!accessToken && !checkingSession && <div className="signup-modal-account">Already have a LOTIQ account? <Link href={`/login?plan=${plan}`}>Sign in to continue</Link></div>}
        <div className="signup-modal-security"><LockKeyhole size={14}/> Your account is protected by Supabase Auth. Payment details are entered on Stripe.</div>
      </div>
    </div>
  );
}
