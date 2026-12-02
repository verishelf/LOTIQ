import { NextRequest, NextResponse } from 'next/server';
import { stripe, stripePriceIds } from '../../../../lib/stripe';

const validPlans = ['essentials', 'growth', 'group'] as const;
type Plan = (typeof validPlans)[number];

export async function POST(request: NextRequest) {
  if (!stripe) return NextResponse.json({ error: 'Stripe is not configured. Add STRIPE_SECRET_KEY in Vercel.' }, { status: 503 });
  let body: { plan?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (!body.plan || !validPlans.includes(body.plan as Plan)) return NextResponse.json({ error: 'Invalid plan.' }, { status: 400 });
  const plan = body.plan as Plan;
  const price = stripePriceIds[plan];
  if (!price) return NextResponse.json({ error: `Stripe Price ID is not configured for ${plan}.` }, { status: 503 });
  const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL;
  if (!origin) return NextResponse.json({ error: 'NEXT_PUBLIC_APP_URL is not configured.' }, { status: 503 });
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price, quantity: 1 }],
      billing_address_collection: 'required',
      allow_promotion_codes: true,
      success_url: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/billing/cancel`,
      metadata: { lotiq_plan: plan },
      subscription_data: { metadata: { lotiq_plan: plan } },
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe Checkout error', error);
    return NextResponse.json({ error: 'Unable to start checkout.' }, { status: 500 });
  }
}
