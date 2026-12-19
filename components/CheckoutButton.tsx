'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import CheckoutSignupModal, { type CheckoutPlan } from './CheckoutSignupModal';

export default function CheckoutButton({ plan, featured = false }: { plan: CheckoutPlan; featured?: boolean }) {
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="checkout-wrap">
      <button className={featured ? 'primary-btn' : 'secondary-btn'} data-track-event="plan_checkout_start" data-track-location="pricing-plan-page" data-plan={plan} onClick={() => setShowSignup(true)}>
        Start with {plan} <ArrowRight size={14}/>
      </button>
      {showSignup && <CheckoutSignupModal plan={plan} onClose={() => setShowSignup(false)}/>}
    </div>
  );
}
