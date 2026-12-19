'use client';

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Loader2, ShieldCheck, Sparkles } from 'lucide-react';
import { calculateProfitRecovery, roundOpportunity, type CalculatorInputs } from '../lib/profit-recovery-calculator';
import { getStoredFirstTouchUtm, withUtmAttribution } from '../lib/utm';
import { isConfirmedLeadCaptureResponse } from '../lib/lead-capture';
import TrackedDemoLink from './TrackedDemoLink';

type LeadStatus = 'idle' | 'sending' | 'sent' | 'error';
const initialInputs: CalculatorInputs = { dealershipType: 'Franchise', monthlyDeliveries: 120, rooftops: 1, usedVehiclesPerMonth: 80, averageDaysToFrontline: 12, averageGrossPerUsedVehicle: 3000, vehiclesOverAgingTarget: 15, declinedServiceOpportunities: 100, serviceRecoveryRate: 0.08, averageRepairOrderValue: 450 };
const money = (value: number) => `$${roundOpportunity(value).toLocaleString('en-US')}`;
const percent = (value: number) => `${Math.round(value * 100)}%`;

export default function DealershipProfitCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(initialInputs);
  const [step, setStep] = useState(1);
  const [showResult, setShowResult] = useState(false);
  const [leadStatus, setLeadStatus] = useState<LeadStatus>('idle');
  const [error, setError] = useState('');
  const started = useRef(false);
  const results = useMemo(() => calculateProfitRecovery(inputs), [inputs]);

  function update(name: keyof CalculatorInputs, value: string) {
    setInputs((current) => ({ ...current, [name]: name === 'dealershipType' ? value : Number(value) } as CalculatorInputs));
  }
  function track(event: string, detail: Record<string, unknown> = {}) {
    const dataLayer = (window as Window & { dataLayer?: Record<string, unknown>[] }).dataLayer;
    dataLayer?.push({ event, ...detail });
  }
  function trackStarted() {
    if (started.current) return;
    started.current = true;
    track('calculator_started');
  }
  function next() {
    if (step < 3) { track('calculator_step_completed', { step }); setStep(step + 1); }
    else { track('calculator_result_viewed', { monthly_opportunity: roundOpportunity(results.totalMonthlyOpportunity), annual_opportunity: roundOpportunity(results.annualOpportunity), has_service_data: true }); track('calculator_completed', { monthly_opportunity: roundOpportunity(results.totalMonthlyOpportunity), rooftops: inputs.rooftops }); setShowResult(true); }
  }
  function back() { if (showResult) setShowResult(false); else setStep(Math.max(1, step - 1)); }
  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (leadStatus === 'sending') return;
    setLeadStatus('sending'); setError('');
    const form = new FormData(event.currentTarget);
    const payload = { firstName: String(form.get('firstName') || '').trim(), lastName: String(form.get('lastName') || '').trim(), email: String(form.get('email') || '').trim(), dealershipName: String(form.get('dealershipName') || '').trim(), jobRole: String(form.get('jobRole') || '').trim(), phone: String(form.get('phone') || '').trim(), consentMarketing: form.get('consentMarketing') === 'on', website: String(form.get('website') || ''), inputs, results };
    try {
      const requestUrl = withUtmAttribution('/api/leads/calculator', window.location.search, getStoredFirstTouchUtm());
      const response = await fetch(requestUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error('Unable to save your report.');
      const capturePayload: unknown = await response.json();
      setLeadStatus('sent');
      if (isConfirmedLeadCaptureResponse(capturePayload)) {
        track('calculator_lead_submitted', { form_name: 'profit_recovery_calculator' });
      }
    } catch (submissionError) {
      track('calculator_lead_capture_failed');
      setLeadStatus('error'); setError(submissionError instanceof Error ? submissionError.message : 'Please try again.');
    }
  }

  return <div className="profit-calculator" onFocus={trackStarted}>
    {!showResult ? <div className="calculator-flow">
      <div className="calculator-progress"><span>Step {step} of 3</span><div><i style={{ width: `${(step / 3) * 100}%` }}/></div></div>
      <div className="calculator-step-head"><div className="eyebrow">Dealership profit recovery</div><h2>{step === 1 ? 'Start with your dealership profile.' : step === 2 ? 'Where does inventory slow down?' : 'Add service follow-up opportunity.'}</h2><p>Use a typical month. Rough numbers are enough to create a useful estimate.</p></div>
      {step === 1 && <div className="calculator-fields"><Field label="Dealership type"><select value={inputs.dealershipType} onChange={(event) => update('dealershipType', event.target.value)}><option>Franchise</option><option>Independent</option><option>Dealer group</option></select></Field><Field label="Monthly retail deliveries" help="Your average monthly deliveries."><input type="number" min="1" max="5000" value={inputs.monthlyDeliveries} onChange={(event) => update('monthlyDeliveries', event.target.value)}/></Field><Field label="Number of rooftops" help="Use one if you are estimating a single store."><input type="number" min="1" max="250" value={inputs.rooftops} onChange={(event) => update('rooftops', event.target.value)}/></Field></div>}
      {step === 2 && <div className="calculator-fields"><Field label="Used vehicles acquired per month"><input type="number" min="1" max="5000" value={inputs.usedVehiclesPerMonth} onChange={(event) => update('usedVehiclesPerMonth', event.target.value)}/></Field><Field label="Average days to frontline" help="Include inspection, parts, repair, detail, photos, pricing, and merchandising."><input type="number" min="1" max="180" value={inputs.averageDaysToFrontline} onChange={(event) => update('averageDaysToFrontline', event.target.value)}/></Field><Field label="Average gross per used vehicle"><input type="number" min="250" max="50000" value={inputs.averageGrossPerUsedVehicle} onChange={(event) => update('averageGrossPerUsedVehicle', event.target.value)}/></Field><Field label="Vehicles over your aging target"><input type="number" min="0" max="5000" value={inputs.vehiclesOverAgingTarget} onChange={(event) => update('vehiclesOverAgingTarget', event.target.value)}/></Field></div>}
      {step === 3 && <div className="calculator-fields"><Field label="Monthly declined or deferred service opportunities"><input type="number" min="0" max="50000" value={inputs.declinedServiceOpportunities} onChange={(event) => update('declinedServiceOpportunities', event.target.value)}/></Field><Field label={`Estimated recovery rate · ${percent(inputs.serviceRecoveryRate)}`}><input type="range" min="1" max="25" value={inputs.serviceRecoveryRate * 100} onChange={(event) => update('serviceRecoveryRate', String(Number(event.target.value) / 100))}/><div className="range-labels"><span>Conservative</span><span>Higher recovery</span></div></Field><Field label="Average repair order value"><input type="number" min="50" max="20000" value={inputs.averageRepairOrderValue} onChange={(event) => update('averageRepairOrderValue', event.target.value)}/></Field></div>}
      <div className="calculator-actions">{step > 1 && <button className="secondary-btn" type="button" onClick={back}><ChevronLeft size={15}/>Back</button>}<button className="primary-btn" type="button" onClick={next}>{step === 3 ? 'See my estimate' : 'Continue'}<ChevronRight size={15}/></button></div>
      <p className="calculator-trust"><ShieldCheck size={15}/> No customer, VIN, or live dealership data is requested.</p>
    </div> : <ResultView inputs={inputs} results={results} onBack={back} onSubmit={submitLead} leadStatus={leadStatus} error={error}/>} 
  </div>;
}

function Field({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) { return <label className="calculator-field"><span>{label}</span>{children}{help && <small>{help}</small>}</label>; }
function ResultView({ inputs, results, onBack, onSubmit, leadStatus, error }: { inputs: CalculatorInputs; results: ReturnType<typeof calculateProfitRecovery>; onBack: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; leadStatus: LeadStatus; error: string }) { return <div className="calculator-result"><button type="button" className="calculator-back" onClick={onBack}><ChevronLeft size={15}/> Edit estimates</button><div className="calculator-result-grid"><div><div className="eyebrow">Estimated opportunity</div><h2>{money(results.totalMonthlyOpportunity)}<small>/ month</small></h2><p className="calculator-result-lead">That is an estimated <strong>{money(results.annualOpportunity)}</strong> annual opportunity based on your inputs.</p><div className="calculator-breakdown"><Breakdown label="Recon and time-to-frontline" value={results.reconOpportunity} detail={`${inputs.averageDaysToFrontline} average days to frontline`}/><Breakdown label="Aging inventory" value={results.agingOpportunity} detail={`${inputs.vehiclesOverAgingTarget} vehicles over target`}/><Breakdown label="Service follow-up" value={results.serviceOpportunity} detail={`${inputs.declinedServiceOpportunities} declined opportunities`}/></div><details className="calculator-assumptions"><summary>How we calculated this</summary><p>We use conservative recovery factors: 1.5% of used-vehicle gross opportunity for recon, 2% of gross on aging units, and your selected service recovery rate. This is a directional estimate, not an accounting forecast.</p></details></div><div className="calculator-lead-card">{leadStatus === 'sent' ? <div className="calculator-success"><CheckCircle2 size={32}/><h3>Your report request is in.</h3><p>We’ll use your estimate to prepare a dealership operations review.</p><TrackedDemoLink className="primary-btn" location="calculator-success">Book a review <ArrowRight size={15}/></TrackedDemoLink></div> : <><div className="eyebrow">Get the detailed report</div><h3>See the actions behind this estimate.</h3><p>We’ll send your breakdown and three workflow recommendations.</p><form onSubmit={onSubmit}><div className="lead-form-row"><input name="firstName" placeholder="First name" autoComplete="given-name" required/><input name="lastName" placeholder="Last name" autoComplete="family-name" required/></div><input name="email" type="email" placeholder="Work email" autoComplete="email" required/><input name="dealershipName" placeholder="Dealership or group" autoComplete="organization" required/><select name="jobRole" defaultValue="" required><option value="" disabled>Your role</option><option>Dealer principal / owner</option><option>General manager</option><option>Used-car manager</option><option>Service director</option><option>Fixed-operations director</option><option>Recon manager</option><option>BDC / customer experience</option><option>Other dealership leader</option></select><input name="phone" placeholder="Phone (optional)" autoComplete="tel"/><label className="lead-consent"><input type="checkbox" name="consentMarketing" required/> I agree LOTIQ may use these details to send my report and follow up about the product.</label><label className="calculator-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>{error && <p className="calculator-error" role="alert">{error}</p>}<button className="primary-btn" type="submit" disabled={leadStatus === 'sending'}>{leadStatus === 'sending' ? <><Loader2 size={15} className="spin"/> Sending report…</> : <>Send my dealership report <ArrowRight size={15}/></>}</button></form></>}</div></div></div> }
function Breakdown({ label, value, detail }: { label: string; value: number; detail: string }) { return <div className="calculator-breakdown-item"><div><strong>{label}</strong><small>{detail}</small></div><b>{money(value)}</b></div>; }
