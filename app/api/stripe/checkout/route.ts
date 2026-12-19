import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { stripe, stripePriceIds } from '../../../../lib/stripe';

const validPlans = ['essentials', 'growth', 'group'] as const;
type Plan = (typeof validPlans)[number];

function authClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

async function recordPendingPlan(userId: string, plan: Plan) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const admin = createClient(url, key, { auth: { persistSession: false } });
  const profile = await admin.from('profiles').select('dealership_id').eq('id', userId).maybeSingle();
  if (profile.data?.dealership_id) await admin.from('dealerships').update({ billing_status: 'pending', billing_plan: plan }).eq('id', profile.data.dealership_id);
}

export async function POST(request: NextRequest) {
  if (!stripe) return NextResponse.json({ error: 'Stripe is not configured. Add STRIPE_SECRET_KEY in Vercel.' }, { status: 503 });
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return NextResponse.json({ error: 'Create or sign in to a LOTIQ account before checkout.' }, { status: 401 });
  const client = authClient();
  if (!client) return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 });
  const { data: { user }, error: userError } = await client.auth.getUser(token);
  if (userError || !user) return NextResponse.json({ error: 'Your session has expired. Sign in again before checkout.' }, { status: 401 });
  let body: { plan?: string; contractAccepted?: boolean; contractVersion?: string; contractAcceptedAt?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (!body.plan || !validPlans.includes(body.plan as Plan)) return NextResponse.json({ error: 'Invalid plan.' }, { status: 400 });
  const plan = body.plan as Plan;
  if (body.contractAccepted !== true || body.contractVersion !== '2026-12-18' || !body.contractAcceptedAt) {
    return NextResponse.json({ error: 'Review and accept the LOTIQ SaaS agreement before checkout.' }, { status: 400 });
  }
  const price = stripePriceIds[plan];
  if (!price) return NextResponse.json({ error: `Stripe Price ID is not configured for ${plan}.` }, { status: 503 });
  const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL;
  if (!origin) return NextResponse.json({ error: 'NEXT_PUBLIC_APP_URL is not configured.' }, { status: 503 });
  try {
    await recordPendingPlan(user.id, plan);
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price, quantity: 1 }],
      customer_email: user.email || undefined,
      billing_address_collection: 'required',
      allow_promotion_codes: true,
      client_reference_id: user.id,
      success_url: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/billing/cancel?plan=${plan}`,
      metadata: { lotiq_plan: plan, supabase_user_id: user.id, contract_version: body.contractVersion, contract_accepted_at: body.contractAcceptedAt, contract_acceptance_email: user.email || '' },
      subscription_data: { metadata: { lotiq_plan: plan, supabase_user_id: user.id, contract_version: body.contractVersion, contract_accepted_at: body.contractAcceptedAt, contract_acceptance_email: user.email || '' } },
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe Checkout error', error);
    return NextResponse.json({ error: 'Unable to start checkout.' }, { status: 500 });
  }
}
