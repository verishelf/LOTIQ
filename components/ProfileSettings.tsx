'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Check, Loader2, UserRound } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useWorkspace } from './WorkspaceData';

export default function ProfileSettings(){
  const { profile, loading, refresh } = useWorkspace();
  const [name,setName]=useState('');
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  useEffect(()=>setName(profile?.full_name||''),[profile?.full_name]);
  async function save(event:FormEvent){
    event.preventDefault();setSaving(true);setMessage('');setError('');
    if(!supabase){setError('Supabase is not configured.');setSaving(false);return;}
    const {data:{user}}=await supabase.auth.getUser();
    if(!user){setError('Your session has expired.');setSaving(false);return;}
    const {error:saveError}=await supabase.from('profiles').update({full_name:name.trim()||null}).eq('id',user.id);
    if(saveError)setError(saveError.message);else{setMessage('Profile name saved.');refresh();}
    setSaving(false);
  }
  return <div className="card profile-settings"><div className="card-head"><div><h3>Profile</h3><span>Personalize your workspace identity</span></div><div className="profile-icon"><UserRound size={17}/></div></div><form onSubmit={save}><label>Display name</label><input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" disabled={loading||saving}/><p className="profile-email">Your sign-in email is managed by Supabase Auth.</p>{error&&<div className="auth-error">{error}</div>}{message&&<div className="auth-message"><Check size={13}/> {message}</div>}<button className="primary-btn" type="submit" disabled={loading||saving}>{saving?<><Loader2 className="spin" size={14}/> Saving…</>: 'Save profile'}</button></form></div>;
}
