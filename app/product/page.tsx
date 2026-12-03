import type { Metadata } from 'next';
import { pageMetadata } from '../../lib/seo';
export const metadata: Metadata = pageMetadata('Dealership Operations Intelligence Platform | LOTIQ', 'LOTIQ connects inventory, recon, service, deals, and actions into one operating picture for dealership leaders.', '/product');
import MarketingPage from '../../components/MarketingPage';
export default function Page(){return <MarketingPage eyebrow="THE LOTIQ PLATFORM" title="One operating picture for every dealership department." description="LOTIQ connects inventory, recon, service, deals, and actions so leaders can see the risk and move the work without replacing the systems they already use." type="sparkles" label="Operations control tower" proof="$38.4k profit at risk surfaced" features={['Cross-department operating cockpit','Evidence-backed AI briefings','Action ownership and deadlines','Role-based dealership visibility']}/>}
