'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/supabase';
import { sanitizeUtmValue } from '../lib/utm';

type Result = 'idle' | 'sending' | 'sent' | 'error';
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export default function DemoRequestForm() {
  const router = useRouter();
  const [result, setResult] = useState<Result>('idle');
  const [errorText, setErrorText] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    // Quietly accept the honeypot so basic bots do not learn the trap.
    if (String(data.get('website') || '').trim()) { setResult('sent'); return; }
    if (!supabase) { setErrorText('The request form is temporarily unavailable. Please try again shortly.'); setResult('error'); return; }

    setResult('sending');
    setErrorText('');
    const params = new URLSearchParams(window.location.search);
    const value = (name: string) => String(data.get(name) || '').trim();
    const { error } = await supabase.from('marketing_leads').insert({
      full_name: value('full_name'),
      business_email: value('business_email'),
      dealership_name: value('dealership_name'),
      role: value('role'),
      focus_area: value('focus_area'),
      landing_path: window.location.pathname,
      consent_given: data.get('consent_given') === 'on',
      utm_source: sanitizeUtmValue(params.get('utm_source')),
      utm_medium: sanitizeUtmValue(params.get('utm_medium')),
      utm_campaign: sanitizeUtmValue(params.get('utm_campaign')),
      utm_term: sanitizeUtmValue(params.get('utm_term')),
      utm_content: sanitizeUtmValue(params.get('utm_content')),
    });

    if (error) {
      setErrorText('We could not send that request just now. Please try again in a moment.');
      setResult('error');
      return;
    }
    (window as DataLayerWindow).dataLayer?.push({ event: 'demo_request_submitted', form_name: 'dealership_demo_request' });
    form.reset();
    setResult('sent');
    router.push('/demo/dashboard');
  }

  return <form className="demo-request-form" onSubmit={submit}>
    <div className="demo-form-grid">
      <label>Full name<input name="full_name" autoComplete="name" maxLength={120} required /></label>
      <label>Work email<input name="business_email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>Dealership or group<input name="dealership_name" autoComplete="organization" maxLength={160} required /></label>
      <label>Your role<select name="role" defaultValue="" required><option value="" disabled>Select a role</option><option>Owner / dealer principal</option><option>General manager</option><option>Fixed operations leader</option><option>Used-car / inventory manager</option><option>Recon manager</option><option>Other dealership leader</option></select></label>
      <label className="demo-form-wide">What would you like to improve?<select name="focus_area" defaultValue="" required><option value="" disabled>Select a priority</option><option>Recon cycle time and bottlenecks</option><option>Aging inventory and profit-risk visibility</option><option>Service follow-up and recovery</option><option>Action ownership across departments</option><option>Multi-rooftop operational visibility</option><option>Other</option></select></label>
      <label className="demo-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
    <label className="demo-consent"><input type="checkbox" name="consent_given" required /> I agree LOTIQ may use these details to respond to this walkthrough request. This is not a newsletter signup.</label>
    <p className="demo-form-privacy">Please don’t submit customer names, VINs, or other confidential dealership data.</p>
    <button className="primary-btn demo-form-submit" type="submit" disabled={result === 'sending'}>{result === 'sending' ? 'Sending request…' : 'Submit and view dashboard demo'}</button>
    {result === 'sent' && <p className="demo-form-success" role="status">Your request is received. Opening the sample dashboard…</p>}
    {result === 'error' && <p className="demo-form-error" role="alert">{errorText}</p>}
  </form>;
}
