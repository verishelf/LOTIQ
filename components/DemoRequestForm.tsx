'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/supabase';
import { getDemoDashboardDestination } from '../lib/demo-request';
import { getStoredFirstTouchUtm, getUtmAttribution } from '../lib/utm';

type Result = 'idle' | 'sending' | 'sent';
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export default function DemoRequestForm() {
  const router = useRouter();
  const [result, setResult] = useState<Result>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    // Keep the honeypot quiet, but never trap a human on the form page.
    if (String(data.get('website') || '').trim()) {
      form.reset();
      router.push(getDemoDashboardDestination(false));
      return;
    }

    setResult('sending');
    const attribution = getUtmAttribution(window.location.search, getStoredFirstTouchUtm());
    const value = (name: string) => String(data.get(name) || '').trim();
    let leadSaved = false;

    if (supabase) {
      let timeoutId: number | undefined;
      try {
        const captureResult = await Promise.race([
          supabase.from('marketing_leads').insert({
            full_name: value('full_name'),
            business_email: value('business_email'),
            dealership_name: value('dealership_name'),
            role: value('role'),
            focus_area: value('focus_area'),
            landing_path: window.location.pathname,
            consent_given: data.get('consent_given') === 'on',
            utm_source: attribution.utm_source || null,
            utm_medium: attribution.utm_medium || null,
            utm_campaign: attribution.utm_campaign || null,
            utm_term: attribution.utm_term || null,
            utm_content: attribution.utm_content || null,
          }).then(({ error }) => error ? 'failed' as const : 'saved' as const),
          new Promise<'timeout'>((resolve) => {
            timeoutId = window.setTimeout(() => resolve('timeout'), 2500);
          }),
        ]);
        leadSaved = captureResult === 'saved';
      } catch {
        // Lead capture is best-effort; it must not gate the public sample dashboard.
      } finally {
        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      }
    }

    if (leadSaved) {
      (window as DataLayerWindow).dataLayer?.push({ event: 'demo_request_submitted', form_name: 'dealership_demo_request' });
    } else {
      (window as DataLayerWindow).dataLayer?.push({ event: 'demo_request_capture_failed', form_name: 'dealership_demo_request' });
    }
    form.reset();
    setResult('sent');
    router.push(getDemoDashboardDestination(leadSaved));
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
    <button className="primary-btn demo-form-submit" type="submit" disabled={result === 'sending'}>{result === 'sending' ? 'Saving request…' : 'Request walkthrough & view sample'}</button>
    <p className="demo-form-skip">Prefer to explore first? <Link href="/demo/dashboard">Open the sample dashboard without submitting.</Link></p>
    {result === 'sent' && <p className="demo-form-success" role="status">Opening the sample dashboard…</p>}
  </form>;
}
