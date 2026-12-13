import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { calculateProfitRecovery, normalizeCalculatorInputs, roundOpportunity } from '../../../../lib/profit-recovery-calculator';
import { getSafeUtmParams } from '../../../../lib/utm';

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const text = (value: unknown, max: number) => String(value || '').trim().slice(0, max);

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    if (text(body.website, 100)) return NextResponse.json({ ok: true, captured: false });

    const firstName = text(body.firstName, 60);
    const lastName = text(body.lastName, 60);
    const email = text(body.email, 254);
    const dealershipName = text(body.dealershipName, 160);
    const role = text(body.jobRole, 80);
    const phone = text(body.phone, 40);
    const consentMarketing = body.consentMarketing === true;
    if (firstName.length < 2 || lastName.length < 2 || dealershipName.length < 2 || role.length < 2 || !emailPattern.test(email) || !consentMarketing) {
      return NextResponse.json({ error: 'Please complete the required fields and consent checkbox.' }, { status: 400 });
    }

    const inputs = normalizeCalculatorInputs((body.inputs || {}) as Record<string, unknown>);
    const results = calculateProfitRecovery(inputs);
    const focusArea = `Calculator: ${roundOpportunity(results.totalMonthlyOpportunity)} monthly opportunity; ${inputs.averageDaysToFrontline} days to frontline; ${inputs.rooftops} rooftops`.slice(0, 120);
    const utm = getSafeUtmParams(new URL(request.url).search);
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://iyqhrdawwsbyfsmmkloe.supabase.co';
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_akkq3U-p45wRfrkeSXca5w_4Oyk39GW';
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from('marketing_leads').insert({
      full_name: `${firstName} ${lastName}`,
      business_email: email,
      dealership_name: dealershipName,
      role,
      focus_area: focusArea,
      landing_path: '/tools/dealership-profit-recovery-calculator',
      consent_given: consentMarketing,
      utm_source: utm.utm_source || null,
      utm_medium: utm.utm_medium || null,
      utm_campaign: utm.utm_campaign || null,
      utm_term: utm.utm_term || null,
      utm_content: utm.utm_content || null,
    });
    if (error) return NextResponse.json({ error: 'We could not save your report right now. Please try again.' }, { status: 502 });

    return NextResponse.json({ ok: true, captured: true });
  } catch {
    return NextResponse.json({ error: 'We could not save your report right now. Please try again.' }, { status: 400 });
  }
}
