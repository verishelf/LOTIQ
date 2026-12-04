import { createClient } from '@supabase/supabase-js';

// These are public Supabase client values. Vercel environment variables override them when configured.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://iyqhrdawwsbyfsmmkloe.supabase.co';
export const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_akkq3U-p45wRfrkeSXca5w_4Oyk39GW';

export const supabase = supabaseUrl && supabasePublishableKey ? createClient(supabaseUrl, supabasePublishableKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
}) : null;

export const isSupabaseConfigured = Boolean(supabase);
