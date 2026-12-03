import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Growth Pricing for Dealership Operations | LOTIQ', '$999 per month for fixed operations teams that need AI-assisted workflows, service recovery, and advanced analytics.', '/pricing/growth');
import PricingPlanPage from '../../../components/PricingPlanPage';
export default function GrowthPage(){return <PricingPlanPage plan="growth" name="Growth" price="$999" eyebrow="One rooftop · Turn signal into action" description="A connected operating layer for fixed ops and leadership teams ready to act on the opportunities hiding in daily work." bestFor="Growing fixed-ops teams" included="AI-assisted operations" accent features={['Everything in Essentials','AI Operations Manager','Service recovery workspace','10 integrations plus analytics','Prioritized recommendations with evidence','Cross-department performance trends']}/>}
