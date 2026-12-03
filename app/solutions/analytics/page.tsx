import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Dealership Fixed Operations Analytics | LOTIQ', 'Measure service workflow, inventory aging, recon bottlenecks, workload, opportunities, and pickup risk in one dashboard.', '/solutions/analytics');
import MarketingPage from '../../../components/MarketingPage';
export default function Page(){return <MarketingPage eyebrow="SOLUTION · ANALYTICS" title="Measure the operating habits behind the result." description="Go beyond reports that describe yesterday. Track cycle time, readiness, follow-up, and bottlenecks in one leadership view." type="analytics" label="Dealership analytics" proof="86% action completion rate" features={['Department performance trends','Recon cycle-time analysis','Inventory readiness reporting','Action and opportunity lift']}/>}
