import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import { stripe } from '../../../../lib/stripe';

function billingClient(){
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url&&key?createClient(url,key,{auth:{persistSession:false}}):null;
}

async function updateBilling(input:{userId?:string;subscriptionId?:string;status:string;plan?:string;customerId?:string;periodEnd?:number|null}){
  const client=billingClient();
  if(!client) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not configured.');
  let dealershipId:string|undefined;
  if(input.userId){
    const profile=await client.from('profiles').select('dealership_id').eq('id',input.userId).maybeSingle();
    dealershipId=profile.data?.dealership_id;
  }
  if(!dealershipId&&input.subscriptionId){
    const dealership=await client.from('dealerships').select('id').eq('stripe_subscription_id',input.subscriptionId).maybeSingle();
    dealershipId=dealership.data?.id;
  }
  if(!dealershipId) throw new Error('No dealership found for Stripe billing event.');
  const update:any={billing_status:input.status};
  if(input.plan) update.billing_plan=input.plan;
  if(input.customerId) update.stripe_customer_id=input.customerId;
  if(input.subscriptionId) update.stripe_subscription_id=input.subscriptionId;
  if(input.periodEnd!==undefined) update.billing_current_period_end=input.periodEnd?new Date(input.periodEnd*1000).toISOString():null;
  const result=await client.from('dealerships').update(update).eq('id',dealershipId);
  if(result.error) throw result.error;
}

function stringValue(value:unknown){return typeof value==='string'?value:undefined}

export async function POST(request:Request){
  if(!stripe||!process.env.STRIPE_WEBHOOK_SECRET)return new NextResponse('Stripe webhook is not configured.',{status:503});
  const signature=(await headers()).get('stripe-signature');
  if(!signature)return new NextResponse('Missing Stripe signature.',{status:400});
  const payload=await request.text();
  let event:Stripe.Event;
  try{event=stripe.webhooks.constructEvent(payload,signature,process.env.STRIPE_WEBHOOK_SECRET) as Stripe.Event}catch(error){console.error('Stripe webhook signature verification failed',error);return new NextResponse('Invalid webhook signature.',{status:400})}
  try{
    if(event.type==='checkout.session.completed'||event.type==='checkout.session.async_payment_succeeded'){
      const session=event.data.object as Stripe.Checkout.Session;
      const subscriptionId=stringValue(session.subscription);
      await updateBilling({userId:session.metadata?.supabase_user_id,subscriptionId,status:session.payment_status==='paid'?'active':'pending',plan:session.metadata?.lotiq_plan,customerId:stringValue(session.customer),periodEnd:null});
    }
    if(event.type==='customer.subscription.updated'||event.type==='customer.subscription.deleted'){
      const subscription=event.data.object as Stripe.Subscription;
      const status=event.type==='customer.subscription.deleted'?'canceled':subscription.status;
      await updateBilling({userId:subscription.metadata?.supabase_user_id,subscriptionId:subscription.id,status,plan:subscription.metadata?.lotiq_plan,customerId:stringValue(subscription.customer),periodEnd:(subscription as any).current_period_end||null});
    }
    return NextResponse.json({received:true});
  }catch(error){
    console.error('Stripe billing state persistence failed',error);
    return new NextResponse('Billing state could not be persisted.',{status:500});
  }
}
