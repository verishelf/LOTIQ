'use client';

import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import CheckoutSignupModal from './CheckoutSignupModal';
import type { CheckoutPlan } from './CheckoutSignupModal';

export default function CheckoutButton({ plan, featured = false }: { plan: CheckoutPlan; featured?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showSignup, setShowSignup] = useState(false);

  async function checkout() {
    setBusy(true);
    setError('');
    try {
      if (!supabase) throw new Error('Supabase is not configured.');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setBusy(false);
        setShowSignup(true);
        return;
      }
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ plan }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error(data.error || 'Unable to start checkout.');
      window.location.assign(data.url);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : 'Unable to start checkout.');
      setBusy(false);
    }
  }

  return (
    <div className="checkout-wrap">
      <button className={featured ? 'primary-btn' : 'secondary-btn'} onClick={checkout} disabled={busy}>
        {busy ? <><Loader2 className="spin" size={14}/> Opening checkout…</> : <>Start with {plan} <ArrowRight size={14}/></>}
      </button>
      {error && <span className="checkout-error" role="alert">{error}</span>}
      {showSignup && <CheckoutSignupModal plan={plan} onClose={() => setShowSignup(false)}/>}
    </div>
  );
}
