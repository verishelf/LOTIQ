import Link from 'next/link';
import CheckoutButton from '../../../components/CheckoutButton';

const validPlans = ['essentials', 'growth', 'group'] as const;
type Plan = (typeof validPlans)[number];

export default async function BillingCancel({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan: requestedPlan } = await searchParams;
  const plan = validPlans.includes(requestedPlan as Plan) ? requestedPlan as Plan : 'growth';
  return <main className="billing-result"><div className="card billing-result-card"><div className="eyebrow">Checkout canceled</div><h1>No payment was made.</h1><p>Stripe only charges after you enter payment details and complete the final payment step. Your LOTIQ account and dealership workspace are still saved.</p><CheckoutButton plan={plan} featured /><div className="billing-secondary-link"><Link href="/#pricing">Choose a different plan</Link></div></div></main>;
}
