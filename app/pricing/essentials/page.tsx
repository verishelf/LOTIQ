import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Essentials Pricing for Dealership Operations | LOTIQ', '$499 per month for one rooftop needing inventory, recon, action, and operating visibility.', '/pricing/essentials');
import PricingPlanPage from '../../../components/PricingPlanPage';
export default function EssentialsPage(){return <PricingPlanPage plan="essentials" name="Essentials" price="$499" eyebrow="One rooftop · Start with signal" description="A focused operating picture for one rooftop that needs to see risk, prioritize work, and keep teams aligned." bestFor="Single-rooftop operators" included="Core intelligence" features={['Core dealership dashboard','Inventory and recon intelligence','Action Center with owners and deadlines','CSV import plus 3 integrations','Unlimited users and role-based access','Audit logs and operational history']}/>}
