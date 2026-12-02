'use client';

import { useState } from 'react';
import { Check, Database, MessageSquare, Send } from 'lucide-react';
import { useWorkspace } from './WorkspaceData';

export default function ServiceOpportunitiesPage(){
  const { opportunities, loading, error } = useWorkspace();
  const [selected,setSelected]=useState(0);
  const [sent,setSent]=useState(false);
  if(loading)return <div className="data-state"><Database size={18}/> Loading service opportunities…</div>;
  if(error)return <div className="data-state"><Database size={18}/> {error}</div>;
  if(!opportunities.length)return <div className="card data-state"><Database size={18}/><span>No service opportunities are connected yet. Add service_opportunities records in Supabase to populate this workspace.</span></div>;
  const item=opportunities[selected]||opportunities[0];
  const total=opportunities.reduce((sum,row)=>sum+Number(row.amount||0),0);
  return <div className="service-workspace"><div className="service-kpis"><div><b>{money(total)}</b><span>Open opportunity</span><em>Across {opportunities.length} customers</em></div><div><b>{opportunities.length}</b><span>Connected records</span><em>Live from Supabase</em></div><div><b>{opportunities.filter(row=>row.status.toLowerCase()!=='closed').length}</b><span>Open records</span><em>Requires follow-up</em></div><div><b>—</b><span>Response time</span><em>Connect outreach data to calculate</em></div></div><div className="service-layout"><div className="service-queue card"><div className="service-queue-head"><div><h3>Recovery queue</h3><p>Connected service opportunities, ordered by record.</p></div></div>{opportunities.map((row,i)=><button key={row.id} className={`queue-row ${selected===i?'selected':''}`} onClick={()=>{setSelected(i);setSent(false)}}><div className="queue-avatar">{initials(row.customer_name)}</div><div className="queue-main"><b>{row.customer_name}</b><span>{row.vehicle||'Vehicle not provided'} · {row.opportunity||'Opportunity not specified'}</span></div><div className="queue-amount"><b>{money(row.amount)}</b><span>{row.status}</span></div><span className="status">{row.status}</span></button>)}</div><div className="service-detail"><div className="card customer-card"><div className="customer-head"><div className="customer-avatar">{initials(item.customer_name)}</div><div><span className="integration-category">SERVICE OPPORTUNITY</span><h3>{item.customer_name}</h3><p>{item.vehicle||'Vehicle not provided'}</p></div><span className="status">{item.status}</span></div><div className="customer-facts"><div><span>Opportunity</span><b>{item.opportunity||'—'}</b></div><div><span>Estimated amount</span><b>{money(item.amount)}</b></div><div><span>Last contact</span><b>{item.last_contact_at?new Date(item.last_contact_at).toLocaleDateString():'—'}</b></div></div></div><div className="card outreach-card"><div className="card-head"><h3>Outreach</h3><span><MessageSquare size={13} style={{verticalAlign:'middle',marginRight:4,color:'#1d5eff'}}/> Preview before send</span></div><div className="message-preview"><p>Review this opportunity and compose an approved message using the customer and repair records from your connected system.</p></div><div className="outreach-actions"><button className="primary-btn" onClick={()=>setSent(true)}>{sent?<><Check size={13}/> Message logged</>:<><Send size={13}/> Log outreach</>}</button></div><div className="outreach-note">Messages are only sent after your connected communications provider is configured.</div></div></div></div></div>;
}
function initials(name:string){return name.split(' ').map(part=>part[0]).join('').slice(0,2).toUpperCase()}
function money(value:number){return value?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value):'—'}
