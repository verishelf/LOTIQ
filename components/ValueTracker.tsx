'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { BadgeCheck, CircleDollarSign, Clock3, Loader2, Plus, ShieldCheck, TriangleAlert } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useWorkspace } from './WorkspaceData';

type Status = 'estimated' | 'confirmed' | 'not_realized';
type ValueRecord = {
  id: string;
  title: string;
  source: string;
  assumptions: string;
  estimated_value: number;
  confirmed_value: number | null;
  status: Status;
  outcome: string | null;
  evidence_summary: string | null;
  owner: string | null;
  due_date: string | null;
  action_id: string | null;
  verified_at: string | null;
  created_at: string;
};

const emptyForm = { title: '', source: '', assumptions: '', estimated_value: '', owner: '', due_date: '', action_id: '' };
const currency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value || 0);
const isMissingTable = (error: any) => error?.code === '42P01' || error?.code === 'PGRST205' || (String(error?.message || '').toLowerCase().includes('impact_records') && String(error?.message || '').toLowerCase().includes('schema cache'));

export default function ValueTracker() {
  const { profile, actions } = useWorkspace();
  const dealershipId = profile?.dealership_id || '';
  const [records, setRecords] = useState<ValueRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [missingTable, setMissingTable] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [verifyId, setVerifyId] = useState('');
  const [verification, setVerification] = useState({ amount: '', outcome: '', evidence: '' });
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    if (!dealershipId) { setRecords([]); setLoading(false); return; }
    if (!supabase) { setRecords([]); setLoading(false); setError('Supabase is not configured.'); return; }
    setLoading(true); setError(''); setMissingTable(false);
    const { data, error: queryError } = await supabase.from('impact_records')
      .select('id,title,source,assumptions,estimated_value,confirmed_value,status,outcome,evidence_summary,owner,due_date,action_id,verified_at,created_at')
      .eq('dealership_id', dealershipId).order('created_at', { ascending: false });
    if (queryError) {
      setRecords([]);
      setMissingTable(isMissingTable(queryError));
      setError(queryError.message);
    } else setRecords((data || []) as ValueRecord[]);
    setLoading(false);
  }, [dealershipId]);

  useEffect(() => { setRecords([]); setVerifyId(''); setError(''); void load(); }, [load]);

  const totals = useMemo(() => ({
    estimated: records.filter(row => row.status === 'estimated').reduce((sum, row) => sum + Number(row.estimated_value || 0), 0),
    confirmed: records.filter(row => row.status === 'confirmed').reduce((sum, row) => sum + Number(row.confirmed_value || 0), 0),
    pending: records.filter(row => row.status === 'estimated').length,
  }), [records]);

  async function addRecord(event: FormEvent) {
    event.preventDefault();
    if (!supabase || !dealershipId) return;
    setSaving(true); setError(''); setMessage('');
    const { error: insertError } = await supabase.from('impact_records').insert({
      dealership_id: dealershipId,
      action_id: form.action_id || null,
      title: form.title.trim(), source: form.source.trim(), assumptions: form.assumptions.trim(),
      estimated_value: Number(form.estimated_value), owner: form.owner.trim() || null,
      due_date: form.due_date || null, status: 'estimated',
    });
    if (insertError) { setMissingTable(isMissingTable(insertError)); setError(insertError.message); }
    else { setForm(emptyForm); setFormOpen(false); setMessage('Estimate saved. It is not counted as confirmed value.'); await load(); }
    setSaving(false);
  }

  async function confirmOutcome(event: FormEvent) {
    event.preventDefault();
    if (!supabase || !dealershipId || !verifyId) return;
    setSaving(true); setError('');
    const { error: updateError } = await supabase.from('impact_records').update({
      status: 'confirmed', confirmed_value: Number(verification.amount), outcome: verification.outcome.trim(),
      evidence_summary: verification.evidence.trim(), verified_at: new Date().toISOString(),
    }).eq('id', verifyId).eq('dealership_id', dealershipId);
    if (updateError) setError(updateError.message);
    else { setVerifyId(''); setVerification({ amount: '', outcome: '', evidence: '' }); setMessage('Outcome recorded as confirmed.'); await load(); }
    setSaving(false);
  }

  async function markUnrealized(id: string) {
    if (!supabase || !dealershipId) return;
    setSaving(true); setError('');
    const { error: updateError } = await supabase.from('impact_records').update({
      status: 'not_realized', confirmed_value: 0, outcome: 'Opportunity was not realized.', verified_at: new Date().toISOString(),
    }).eq('id', id).eq('dealership_id', dealershipId);
    if (updateError) setError(updateError.message);
    else { setMessage('Opportunity recorded as not realized.'); await load(); }
    setSaving(false);
  }

  return <div className="value-tracker">
    <div className="value-tracker-intro card">
      <div className="value-tracker-intro-icon"><ShieldCheck size={20}/></div>
      <div><b>Make every value claim traceable</b><p>Log the source and calculation behind an estimate. Count value as confirmed only after someone records the actual outcome and evidence.</p></div>
    </div>

    {missingTable && <div className="value-setup-notice"><TriangleAlert size={17}/><div><b>One-time setup required</b><p>Run <code>supabase/impact-ledger.sql</code> in the linked Supabase project’s SQL editor. It creates the dealership-scoped table and access policies needed for this ledger.</p></div></div>}
    {error && !missingTable && <div className="auth-error">{error}</div>}
    {message && <div className="entry-success">{message}</div>}

    <div className="value-kpis">
      <div className="value-kpi confirmed"><span>Confirmed value</span><strong>{currency(totals.confirmed)}</strong><small>Recorded outcomes only</small></div>
      <div className="value-kpi estimated"><span>Estimated opportunity</span><strong>{currency(totals.estimated)}</strong><small>{totals.pending} unverified {totals.pending === 1 ? 'estimate' : 'estimates'} · excluded from confirmed value</small></div>
      <div className="value-kpi"><span>Tracked outcomes</span><strong>{records.filter(row => row.status !== 'estimated').length}</strong><small>Confirmed or not realized</small></div>
    </div>

    <section className="card value-ledger">
      <div className="card-head"><div><h3>Impact ledger</h3><span>Dealership workspace · visible to authorized teammates</span></div><button className="primary-btn value-add" onClick={() => { setFormOpen(!formOpen); setError(''); }}><Plus size={14}/>{formOpen ? 'Close' : 'Log opportunity'}</button></div>

      {formOpen && <form className="value-form" onSubmit={addRecord}>
        <div className="value-form-heading"><CircleDollarSign size={17}/><div><b>Document an estimated opportunity</b><small>Keep the source and math visible so a teammate can verify it later.</small></div></div>
        <div className="value-form-grid">
          <label><span>Opportunity or recommendation</span><input className="input" required maxLength={160} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Reduce days waiting on parts"/></label>
          <label><span>Estimated value (USD)</span><input className="input" type="number" min="0" step="0.01" required value={form.estimated_value} onChange={e => setForm({ ...form, estimated_value: e.target.value })} placeholder="0.00"/></label>
          <label><span>Source</span><input className="input" required maxLength={240} value={form.source} onChange={e => setForm({ ...form, source: e.target.value })} placeholder="Inventory report, repair order, CRM…"/></label>
          <label><span>Calculation and assumptions</span><textarea className="input" required maxLength={1000} value={form.assumptions} onChange={e => setForm({ ...form, assumptions: e.target.value })} placeholder="Show the inputs, formula, and assumptions behind this estimate."/></label>
          <label><span>Owner</span><input className="input" maxLength={120} value={form.owner} onChange={e => setForm({ ...form, owner: e.target.value })} placeholder="Teammate responsible"/></label>
          <label><span>Follow-up date</span><input className="input" type="date" value={form.due_date} onChange={e => setForm({ ...form, due_date: e.target.value })}/></label>
          <label className="value-action-select"><span>Related action (optional)</span><select className="input" value={form.action_id} onChange={e => setForm({ ...form, action_id: e.target.value })}><option value="">No linked action</option>{actions.map(action => <option key={action.id} value={action.id}>{action.title}</option>)}</select></label>
        </div>
        <div className="value-form-footer"><span>Estimates are kept separate from confirmed results.</span><button className="primary-btn" disabled={saving}>{saving ? <><Loader2 className="spin" size={14}/> Saving…</> : 'Save estimate'}</button></div>
      </form>}

      {loading ? <div className="data-state"><Loader2 className="spin" size={17}/><span>Loading value records…</span></div> : missingTable ? null : records.length === 0 ? <div className="value-empty"><Clock3 size={23}/><b>No opportunities tracked yet</b><p>Start with one operational recommendation, document how it was calculated, and assign the next follow-up.</p><button className="secondary-btn" onClick={() => setFormOpen(true)}>Log first opportunity</button></div> : <div className="value-record-list">
        {records.map(record => <article className="value-record" key={record.id}>
          <div className="value-record-main">
            <div className="value-record-heading"><div><h4>{record.title}</h4><span className={`value-status ${record.status}`}>{record.status === 'not_realized' ? 'Not realized' : record.status === 'confirmed' ? 'Confirmed' : 'Estimated'}</span></div><div className="value-record-amount"><strong>{record.status === 'not_realized' ? currency(0) : record.status === 'confirmed' ? currency(Number(record.confirmed_value)) : currency(Number(record.estimated_value))}</strong>{record.status === 'not_realized'&&<small className="value-original-estimate">Original estimate {currency(Number(record.estimated_value))} · not realized</small>}</div></div>
            <p className="value-source"><b>Source:</b> {record.source}</p>
            <p className="value-assumption"><b>Calculation & assumptions:</b> {record.assumptions}</p>
            {(record.owner || record.due_date || record.action_id) && <div className="value-followup">{record.owner && <span>Owner: {record.owner}</span>}{record.due_date && <span>Follow-up: {record.due_date}</span>}{record.action_id && <Link className="value-related-action" href="/dashboard/actions">Linked action: {actions.find(action => action.id === record.action_id)?.title || 'Open Action Center'}</Link>}</div>}
            {record.status !== 'estimated' && <div className="value-proof"><b>Outcome:</b> {record.outcome || 'Outcome recorded'}{record.evidence_summary && <span><b>Evidence:</b> {record.evidence_summary}</span>}{record.verified_at && <small>Recorded {new Date(record.verified_at).toLocaleDateString()}</small>}</div>}
            {record.status === 'estimated' && <div className="value-record-actions"><button className="secondary-btn" onClick={() => { setVerifyId(verifyId === record.id ? '' : record.id); setVerification({ amount: '', outcome: '', evidence: '' }); }}>Record actual outcome</button><button className="value-text-button" disabled={saving} onClick={() => void markUnrealized(record.id)}>Mark not realized</button></div>}
            {verifyId === record.id && <form className="value-verify-form" onSubmit={confirmOutcome}><label><span>Confirmed value (USD)</span><input className="input" type="number" min="0" step="0.01" required value={verification.amount} onChange={e => setVerification({ ...verification, amount: e.target.value })}/></label><label><span>What happened?</span><input className="input" maxLength={500} required value={verification.outcome} onChange={e => setVerification({ ...verification, outcome: e.target.value })} placeholder="Describe the measured outcome"/></label><label><span>Evidence note</span><input className="input" maxLength={500} required value={verification.evidence} onChange={e => setVerification({ ...verification, evidence: e.target.value })} placeholder="Report or record used to verify (no customer PII)"/></label><button className="primary-btn" disabled={saving}>{saving ? 'Saving…' : 'Confirm outcome'}</button></form>}
          </div>
        </article>)}
      </div>}
    </section>
    <p className="value-disclaimer"><BadgeCheck size={14}/> LOTIQ shows only values your team records. Estimates are not savings, and this ledger does not calculate subscription ROI or verify source-system data.</p>
  </div>;
}
