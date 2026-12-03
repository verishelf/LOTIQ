'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

export type InventoryUnit = { id:string; stock:string; vin:string|null; vehicle:string; days:number; acquisition:number; recon:number; market:number; status:string; profit_risk:number };
export type WorkspaceAction = { id:string; title:string; detail:string|null; department:string|null; priority:string; owner:string|null; due_date:string|null; status:string };
export type ServiceOpportunity = { id:string; customer_name:string; vehicle:string|null; opportunity:string|null; amount:number; status:string; last_contact_at:string|null };
export type ServiceDriveJob = { id:string; customer_name:string; stock_number:string|null; vehicle:string|null; tag:string|null; label:string|null; assigned_role:string|null; assigned_to:string|null; status:string; has_loaner:boolean; payment_status:string; inspection_status:string; wash_status:string; appointment_at:string|null; notes:string|null };
export type Plan = 'essentials'|'growth'|'group';
type Profile = { id:string; full_name:string|null; role:string; dealership_id:string|null; dealership_name:string; billing_plan:Plan|null };
type WorkspaceValue = { profile:Profile|null; inventory:InventoryUnit[]; actions:WorkspaceAction[]; opportunities:ServiceOpportunity[]; serviceJobs:ServiceDriveJob[]; loading:boolean; error:string; refresh:()=>void };
const WorkspaceContext=createContext<WorkspaceValue>({profile:null,inventory:[],actions:[],opportunities:[],serviceJobs:[],loading:true,error:'',refresh:()=>{}});
export function WorkspaceProvider({children}:{children:React.ReactNode}){
  const [value,setValue]=useState<Omit<WorkspaceValue,'refresh'>>({profile:null,inventory:[],actions:[],opportunities:[],serviceJobs:[],loading:true,error:''});
  const [version,setVersion]=useState(0);
  useEffect(()=>{let active=true;(async()=>{
    if(!supabase){if(active)setValue(v=>({...v,loading:false,error:'Supabase is not configured.'}));return;}
    const {data:{user}}=await supabase.auth.getUser();
    if(!user){if(active)setValue(v=>({...v,loading:false,error:'No authenticated user.'}));return;}
    const profileResult=await supabase.from('profiles').select('id,full_name,role,dealership_id,dealerships(name,billing_plan)').eq('id',user.id).maybeSingle();
    if(profileResult.error){if(active)setValue(v=>({...v,loading:false,error:profileResult.error.message}));return;}
    const profileRow=profileResult.data as any;
    const dealershipName=Array.isArray(profileRow?.dealerships)?profileRow?.dealerships?.[0]?.name:profileRow?.dealerships?.name;
    const profile=profileRow?{...profileRow,dealership_name:dealershipName||'Your dealership',billing_plan:(Array.isArray(profileRow?.dealerships)?profileRow?.dealerships?.[0]?.billing_plan:profileRow?.dealerships?.billing_plan)||null}:null;
    if(!profile?.dealership_id){if(active)setValue({profile,inventory:[],actions:[],opportunities:[],serviceJobs:[],loading:false,error:'Your account is not linked to a dealership yet.'});return;}
    const [inventoryResult,actionsResult,opportunitiesResult,serviceJobsResult]=await Promise.all([
      supabase.from('inventory_units').select('id,stock,vin,vehicle,days,acquisition,recon,market,status,profit_risk').eq('dealership_id',profile.dealership_id).order('days',{ascending:false}),
      supabase.from('actions').select('id,title,detail,department,priority,owner,due_date,status').eq('dealership_id',profile.dealership_id).order('created_at',{ascending:false}),
      supabase.from('service_opportunities').select('id,customer_name,vehicle,opportunity,amount,status,last_contact_at').eq('dealership_id',profile.dealership_id).order('created_at',{ascending:false}),
      supabase.from('service_drive_jobs').select('id,customer_name,stock_number,vehicle,tag,label,assigned_role,assigned_to,status,has_loaner,payment_status,inspection_status,wash_status,appointment_at,notes').eq('dealership_id',profile.dealership_id).order('appointment_at',{ascending:true}),
    ]);
    const queryError=inventoryResult.error||actionsResult.error||opportunitiesResult.error||serviceJobsResult.error;
    if(active)setValue({profile,inventory:(inventoryResult.data||[]) as InventoryUnit[],actions:(actionsResult.data||[]) as WorkspaceAction[],opportunities:(opportunitiesResult.data||[]) as ServiceOpportunity[],serviceJobs:(serviceJobsResult.data||[]) as ServiceDriveJob[],loading:false,error:queryError?.message||''});
  })();return()=>{active=false}},[version]);
  const context=useMemo(()=>({...value,refresh:()=>setVersion(x=>x+1)}),[value]);
  return <WorkspaceContext.Provider value={context}>{children}</WorkspaceContext.Provider>;
}
export const useWorkspace=()=>useContext(WorkspaceContext);
