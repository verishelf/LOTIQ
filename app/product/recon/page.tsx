import type { Metadata } from 'next';
import MarketingPage from '../../../components/MarketingPage';
import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'Automotive Recon Management Software | LOTIQ',
  'Track every vehicle from acquisition through parts, repair, inspection, photography, and front-line readiness.',
  '/product/recon',
);

export default function Page() {
  return <MarketingPage
    eyebrow="PRODUCT · RECON"
    title="Turn every recon delay into a visible decision."
    description="Track each unit from acquisition to front-line ready, find the handoff that is stuck, and give the next owner a clear reason to move."
    type="recon"
    label="Recon intelligence"
    proof="24 units in recon · 7 parts pending"
    features={['Stage-by-stage workflow visibility', 'Parts and vendor bottlenecks', 'Cycle-time and spend tracking', 'Priority escalations for managers']}
    guide={{
      href: '/blog/best-auto-recon-software',
      label: 'AUTO RECON SOFTWARE BUYER’S GUIDE',
      heading: 'What should you compare in auto recon software?',
      description: 'Review stages, handoff ownership, waiting time, timestamps, integrations, and frontline readiness before choosing a workflow tool.',
    }}
  />;
}
