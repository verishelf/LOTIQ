'use client';

import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function CheckoutButton({ plan, featured=false }: { plan:'essentials'|'growth'|'group'; featured?:boolean }) {
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function checkout(){
    setBusy(true);setError('');
    try {
      if (!supabase) throw new Error('Supabase is not configured.');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { window.location.assign(`/signup?plan=${plan}`); return; }
      const response=await fetch('/api/stripe/checkout',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${session.access_token}`},body:JSON.stringify({plan})});
      const data=await response.json();
      if(!response.ok||!data.url) throw new Error(data.error||'Unable to start checkout.');
      window.location.assign(data.url);
    } catch(error) { setError(error instanceof Error?error.message:'Unable to start checkout.');setBusy(false); }
  }
  return <div className="checkout-wrap"><button className={featured?'primary-btn':'secondary-btn'} onClick={checkout} disabled={busy}>{busy?<><Loader2 className="spin" size={14}/> Opening checkout…</>:<>Start with {plan}<ArrowRight size={14}/></>}</button>{error&&<span className="checkout-error">{error}</span>}</div>;
}
