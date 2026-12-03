import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Automotive Recon Management Software | LOTIQ', 'Track every vehicle from acquisition through parts, repair, inspection, photography, and front-line readiness.', '/product/recon');
import MarketingPage from '../../../components/MarketingPage';
export default function Page(){return <MarketingPage eyebrow="PRODUCT · RECON" title="Turn every recon delay into a visible decision." description="Track each unit from acquisition to front-line ready, find the handoff that is stuck, and give the next owner a clear reason to move." type="recon" label="Recon intelligence" proof="24 units in recon · 7 parts pending" features={['Stage-by-stage workflow visibility','Parts and vendor bottlenecks','Cycle-time and spend tracking','Priority escalations for managers']}/>}
