import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '../../../../lib/stripe';

export async function POST(request: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) return new NextResponse('Stripe webhook is not configured.', { status: 503 });
  const signature = headers().get('stripe-signature');
  if (!signature) return new NextResponse('Missing Stripe signature.', { status: 400 });
  const payload = await request.text();
  try {
    const event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET);
    // Subscription state should be persisted to Supabase in the production billing worker.
    // Checkout remains valid even when the app has not yet created a local billing record.
    switch (event.type) {
      case 'checkout.session.completed':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        console.info('Stripe billing event received', event.type);
        break;
    }
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Stripe webhook signature verification failed', error);
    return new NextResponse('Invalid webhook signature.', { status: 400 });
  }
}
