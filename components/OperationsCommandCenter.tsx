'use client';

import Link from 'next/link';
import { AlertTriangle, ArrowRight, CarFront, CheckCircle2, Clock3, DollarSign, Droplets, UserRound, Wrench } from 'lucide-react';
import { ServiceDriveJob, useWorkspace } from './WorkspaceData';

const money=(value:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value||0);
const initials=(name:string)=>name.split(' ').map(part=>part[0]).join('').slice(0,2).toUpperCase();
const time=(value:string|null)=>value?new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit'}).format(new Date(value)):'No time';

function AttentionItem({tone,title,detail,href}:{tone:'danger'|'warning'|'good';title:string;detail:string;href:string}){
  return <Link href={href} className="ops-attention-item"><span className={`ops-attention-icon ${tone}`}><AlertTriangle size={14}/></span><span className="ops-attention-copy"><b>{title}</b><small>{detail}</small></span><ArrowRight size={14}/></Link>;
}

function JobRow({job}:{job:ServiceDriveJob}){
  return <Link href="/dashboard/service" className="ops-job-row"><span className="ops-job-avatar">{initials(job.customer_name)}</span><span className="ops-job-copy"><b>{job.customer_name}</b><small>{job.vehicle||'Vehicle not provided'} · {job.assigned_role||'Unassigned'}</small></span><span className={`status ${job.wash_status==='WASH COMPLETED'?'good':job.wash_status==='WASH IN PROGRESS'?'warning':'danger'}`}>{job.wash_status||'NEEDS WASH'}</span></Link>;
}

export default function OperationsCommandCenter(){
  const {inventory,actions,opportunities,serviceJobs}=useWorkspace();
  const today=new Date().toDateString();
  const todayJobs=serviceJobs.filter(job=>job.appointment_at&&new Date(job.appointment_at).toDateString()===today);
  const activeJobs=serviceJobs.filter(job=>!['Complete','Ready'].includes(job.status));
  const waitingApproval=opportunities.filter(row=>/pending|recommended|await/i.test(row.status));
  const overdueActions=actions.filter(row=>row.status.toLowerCase()!=='completed'&&row.due_date&&new Date(row.due_date)<new Date());
  const washQueue=serviceJobs.filter(job=>job.wash_status!=='WASH COMPLETED');
  const unassigned=serviceJobs.filter(job=>!job.assigned_role||!job.assigned_to);
  const completedToday=serviceJobs.filter(job=>job.status==='Complete').length;
  const attention=[
    ...(washQueue.length?[{tone:'danger' as const,title:`${washQueue.length} vehicle${washQueue.length===1?'':'s'} need wash attention`,detail:'Open the Service Drive to update the next wash step.',href:'/dashboard/service'}]:[]),
    ...(overdueActions.length?[{tone:'warning' as const,title:`${overdueActions.length} overdue action${overdueActions.length===1?'':'s'}`,detail:'Review ownership and move blocked work forward.',href:'/dashboard/actions'}]:[]),
    ...(waitingApproval.length?[{tone:'warning' as const,title:`${waitingApproval.length} service opportunit${waitingApproval.length===1?'y':'ies'} awaiting action`,detail:'Follow up before the customer leaves the opportunity behind.',href:'/dashboard/service'}]:[]),
    ...(unassigned.length?[{tone:'danger' as const,title:`${unassigned.length} Service Drive job${unassigned.length===1?'':'s'} unassigned`,detail:'Assign a role or team member to create accountability.',href:'/dashboard/service'}]:[]),
  ].slice(0,5);
  const workload=['Porter','Detailer','Service Advisor','Technician'].map(role=>({role,count:serviceJobs.filter(job=>job.assigned_role===role&&job.status!=='Complete').length}));
  return <section className="ops-command-center">
    <div className="ops-section-head"><div><div className="eyebrow">OPERATIONS COMMAND CENTER</div><h2>What needs to move next</h2><p>Live operating signals from your inventory, action center, service opportunities, and Service Drive.</p></div><span className="ops-live-badge"><i/> Live dealership data</span></div>
    <div className="ops-kpi-grid"><div className="ops-kpi"><CarFront size={17}/><span>Today’s appointments</span><b>{todayJobs.length}</b><small>{activeJobs.length} active across Service Drive</small></div><div className="ops-kpi"><Clock3 size={17}/><span>Vehicles in workflow</span><b>{activeJobs.length}</b><small>{unassigned.length} need assignment</small></div><div className="ops-kpi"><Droplets size={17}/><span>Wash queue</span><b>{washQueue.length}</b><small>{serviceJobs.length-washQueue.length} completed</small></div><div className="ops-kpi"><DollarSign size={17}/><span>Open opportunity value</span><b>{money(waitingApproval.reduce((sum,row)=>sum+Number(row.amount||0),0))}</b><small>{waitingApproval.length} opportunities need follow-up</small></div></div>
    <div className="ops-grid"><div className="card ops-attention-card"><div className="card-head"><h3><AlertTriangle size={15}/> Attention required</h3><span>{attention.length} active signals</span></div>{attention.length?<div className="ops-attention-list">{attention.map((item,index)=><AttentionItem key={`${item.title}-${index}`} {...item}/>)}</div>:<div className="ops-empty"><CheckCircle2 size={18}/>No urgent blockers detected in connected records.</div>}</div><div className="card ops-workload-card"><div className="card-head"><h3><UserRound size={15}/> Team workload</h3><Link href="/dashboard/service"><span>Open Service Drive →</span></Link></div>{workload.map(item=><div className="ops-workload-row" key={item.role}><span>{item.role}</span><div><i style={{width:`${Math.min(100,Math.max(7,item.count*18))}%`}}/></div><b>{item.count}</b></div>)}{!serviceJobs.length&&<div className="ops-empty">Add Service Drive appointments to see workload.</div>}</div></div>
    <div className="ops-grid ops-lower-grid"><div className="card ops-service-card"><div className="card-head"><h3><Wrench size={15}/> Live Service Drive</h3><Link href="/dashboard/service"><span>View all →</span></Link></div>{serviceJobs.slice(0,5).map(job=><JobRow job={job} key={job.id}/>)}{!serviceJobs.length&&<div className="ops-empty">No Service Drive records are connected yet.</div>}</div><div className="card ops-report-card"><div className="card-head"><h3>Today at a glance</h3><span>Live totals</span></div><div className="ops-report-row"><span>Completed service jobs</span><b>{completedToday}</b></div><div className="ops-report-row"><span>Inventory in recon</span><b>{inventory.filter(row=>/recon|parts|repair|inspection/i.test(row.status)).length}</b></div><div className="ops-report-row"><span>Open actions</span><b>{actions.filter(row=>row.status.toLowerCase()!=='completed').length}</b></div><div className="ops-report-row"><span>Service opportunities</span><b>{opportunities.length}</b></div><div className="ops-report-footer"><span>Need a deeper view?</span><Link href="/dashboard/analytics">Open analytics <ArrowRight size={13}/></Link></div></div></div>
  </section>;
}
