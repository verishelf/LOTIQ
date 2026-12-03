import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Group Pricing for Multi-Rooftop Dealerships | LOTIQ', '$1,999 per month starting price for dealer groups needing multi-rooftop visibility, benchmarking, and executive reporting.', '/pricing/group');
import PricingPlanPage from '../../../components/PricingPlanPage';
export default function GroupPage(){return <PricingPlanPage plan="group" name="Group" price="$1,999" eyebrow="Multi-rooftop · See the whole group" description="A control tower for multi-store groups that need consistent operating visibility, local accountability, and a rollout built to scale." bestFor="Multi-rooftop dealer groups" included="Group control tower" features={['Everything in Growth','Multi-rooftop control tower','Custom data adapters','Dedicated rollout and SLA','Cross-store benchmarking','Executive analytics and reporting']}/>}
