'use client';

import { FormEvent, useState } from 'react';
import { Check, Edit3, Loader2, Trash2, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

type CrudType = 'inventory' | 'action' | 'opportunity' | 'serviceDrive';
type Props = { type: CrudType; id: string; record: Record<string, any>; onChanged: () => void };

const fields: Record<CrudType, { key: string; label: string; type?: string }[]> = {
  inventory: [
    { key: 'stock', label: 'Stock number' }, { key: 'vehicle', label: 'Vehicle' }, { key: 'vin', label: 'VIN' }, { key: 'status', label: 'Status' }, { key: 'days', label: 'Days', type: 'number' }, { key: 'acquisition', label: 'Acquisition', type: 'number' }, { key: 'recon', label: 'Recon', type: 'number' }, { key: 'market', label: 'Market', type: 'number' }, { key: 'profit_risk', label: 'Profit risk', type: 'number' },
  ],
  action: [
    { key: 'title', label: 'Title' }, { key: 'detail', label: 'Details' }, { key: 'department', label: 'Department' }, { key: 'priority', label: 'Priority' }, { key: 'owner', label: 'Owner' }, { key: 'due_date', label: 'Due date', type: 'date' }, { key: 'status', label: 'Status' },
  ],
  opportunity: [
    { key: 'customer_name', label: 'Customer name' }, { key: 'vehicle', label: 'Vehicle' }, { key: 'opportunity', label: 'Opportunity' }, { key: 'amount', label: 'Amount', type: 'number' }, { key: 'status', label: 'Status' },
  ],
  serviceDrive: [
    { key: 'customer_name', label: 'Customer name' }, { key: 'vehicle', label: 'Vehicle' }, { key: 'stock_number', label: 'Stock number' }, { key: 'tag', label: 'Tag number' }, { key: 'label', label: 'Label' }, { key: 'assigned_role', label: 'Assigned role' }, { key: 'assigned_to', label: 'Assigned person' }, { key: 'status', label: 'Status' }, { key: 'payment_status', label: 'Payment' }, { key: 'inspection_status', label: 'Inspection' }, { key: 'wash_status', label: 'Wash status' }, { key: 'notes', label: 'Notes' },
  ],
};

const tableFor: Record<CrudType, string> = { inventory: 'inventory_units', action: 'actions', opportunity: 'service_opportunities', serviceDrive: 'service_drive_jobs' };

export default function CrudControls({ type, id, record, onChanged }: Props) {
  const [editing, setEditing] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const [values, setValues] = useState<Record<string, any>>(() => Object.fromEntries(fields[type].map(field => [field.key, record[field.key] ?? ''])));
  const update = (key: string, value: string) => setValues(current => ({ ...current, [key]: value }));
  async function save(event: FormEvent) { event.preventDefault(); if (!supabase) { setError('Supabase is not configured.'); return; } setBusy(true); setError(''); const payload = { ...values }; fields[type].filter(field => field.type === 'number').forEach(field => { payload[field.key] = Number(payload[field.key]) || 0; }); if (type === 'serviceDrive') payload.has_loaner = payload.label === 'Has Loaner'; const { data, error: updateError } = await supabase.from(tableFor[type]).update(payload).eq('id', id).select('id').maybeSingle(); if (updateError) setError(updateError.message); else if (!data) setError('This record was not updated. It may have been removed or your account may not have permission.'); else { setEditing(false); onChanged(); } setBusy(false); }
  async function remove() { if (!supabase) { setError('Supabase is not configured.'); setEditing(true); return; } if (!window.confirm('Delete this record? This cannot be undone.')) return; setBusy(true); setError(''); const { data, error: deleteError } = await supabase.from(tableFor[type]).delete().eq('id', id).select('id').maybeSingle(); if (deleteError) { setError(deleteError.message); setEditing(true); } else if (!data) { setError('This record was not deleted. It may have been removed or your account may not have permission.'); setEditing(true); } else onChanged(); setBusy(false); }
  const recordLabel = type==='inventory'?'inventory':type==='action'?'action':type==='opportunity'?'service opportunity':'Service Drive appointment';
  return <>{<div className="crud-controls"><button aria-label="Edit record" className="crud-icon edit" onClick={() => setEditing(true)} disabled={busy}><Edit3 size={13}/></button><button aria-label="Delete record" className="crud-icon delete" onClick={remove} disabled={busy}>{busy?<Loader2 className="spin" size={13}/>:<Trash2 size={13}/>}</button></div>}{editing&&<div className="crud-backdrop"><form className="crud-dialog card" onSubmit={save}><div className="crud-dialog-head"><div><div className="eyebrow">EDIT RECORD</div><h2>Update {recordLabel}</h2></div><button type="button" className="icon-button" onClick={() => setEditing(false)}><X size={18}/></button></div><div className="crud-fields">{fields[type].map(field=><label key={field.key}><span>{field.label}</span><input className="input" type={field.type||'text'} value={values[field.key]} onChange={event => update(field.key, event.target.value)} required={field.key==='stock'||field.key==='vehicle'||field.key==='title'||field.key==='customer_name'}/></label>)}</div>{error&&<div className="auth-error">{error}</div>}<div className="crud-dialog-actions"><button type="button" className="secondary-btn" onClick={() => setEditing(false)}>Cancel</button><button className="primary-btn" disabled={busy}>{busy?<><Loader2 className="spin" size={13}/> Saving…</>:<><Check size={13}/> Save changes</>}</button></div></form></div>}</>;
}
