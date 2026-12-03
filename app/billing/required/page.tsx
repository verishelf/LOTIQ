'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { ArrowRight, Loader2, LockKeyhole, LogOut } from 'lucide-react';
import { supabase } from '../../../lib/supabase';

function RequiredContent(){
  const params=useSearchParams();
  const plan=params.get('plan')||'growth';
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [loggingOut,setLoggingOut]=useState(false);
  async function continueCheckout(){
    if(!supabase){setError('Supabase is not configured.');return;}
    setBusy(true);setError('');
    const {data:{session}}=await supabase.auth.getSession();
    if(!session){window.location.assign(`/login?plan=${encodeURIComponent(plan)}`);return;}
    const response=await fetch('/api/stripe/checkout',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${session.access_token}`},body:JSON.stringify({plan})});
    const result=await response.json();
    if(!response.ok||!result.url){setError(result.error||'Unable to start secure checkout.');setBusy(false);return;}
    window.location.assign(result.url);
  }
  async function logOut(){
    setLoggingOut(true);
    await supabase?.auth.signOut();
    window.location.assign('/login');
  }
  return <main className="login-page"><div className="login-wrap"><Link className="brand" href="/" style={{justifyContent:'center',marginBottom:35}}><span className="brand-mark">LQ</span> LOTIQ</Link><div className="card login-card"><div className="eyebrow">Payment required</div><h1>Finish setting up your workspace</h1><p className="login-copy">Your LOTIQ account is secure, but your dealership workspace stays locked until Stripe confirms your subscription.</p>{error&&<div className="auth-error">{error}</div>}<button className="primary-btn login-submit" onClick={continueCheckout} disabled={busy||loggingOut}>{busy?<><Loader2 className="spin" size={14}/> Opening checkout…</>:<>Continue to secure checkout <ArrowRight size={14}/></>}</button><Link className="secondary-btn" href="/login" style={{display:'block',textAlign:'center',marginTop:10}}>Use a different account</Link><button className="link-btn billing-logout" onClick={logOut} disabled={loggingOut}>{loggingOut?<><Loader2 className="spin" size={13}/> Logging out…</>:<><LogOut size={13}/> Log out</>}</button><div className="login-divider"><span>{plan} plan</span></div><div className="login-security"><LockKeyhole size={14}/> Your access activates after Stripe confirms payment</div></div><p className="login-legal">Already paid? Wait a moment for Stripe’s webhook to update your workspace, then sign in again.</p></div></main>;
}

export default function BillingRequiredPage(){return <Suspense fallback={<main className="auth-status">Loading billing status…</main>}><RequiredContent/></Suspense>}
