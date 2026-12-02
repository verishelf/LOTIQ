import Stripe from 'stripe';

const secretKey = process.env.STRIPE_SECRET_KEY;
export const stripe = secretKey ? new Stripe(secretKey) : null;

export const stripePriceIds = {
  essentials: process.env.STRIPE_PRICE_ESSENTIALS || '',
  growth: process.env.STRIPE_PRICE_GROWTH || '',
  group: process.env.STRIPE_PRICE_GROUP || '',
} as const;
