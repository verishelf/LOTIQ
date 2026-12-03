'use client';

import Link from 'next/link';
import { LockKeyhole, Sparkles } from 'lucide-react';
import { Plan, useWorkspace } from './WorkspaceData';

const rank:Record<Plan,number>={essentials:1,growth:2,group:3};
const labels:Record<Plan,string>={essentials:'Essentials',growth:'Growth',group:'Group'};

export default function PlanGate({required,feature,children}:{required:Plan;feature:string;children:React.ReactNode}){
  const {profile}=useWorkspace();
  const current=(profile?.billing_plan||'essentials') as Plan;
  if(rank[current]>=rank[required]) return <>{children}</>;
  return <div className="plan-gate card"><div className="plan-gate-icon"><LockKeyhole size={20}/></div><div><div className="eyebrow">{labels[required]} feature</div><h2>{feature} is available on {labels[required]}</h2><p>Your workspace is currently on the {labels[current]} plan. Upgrade to unlock this module while keeping your connected dealership data.</p><Link className="primary-btn" href={`/pricing/${required}`}><Sparkles size={14}/> View {labels[required]} plan</Link></div></div>;
}
