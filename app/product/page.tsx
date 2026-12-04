import type { Metadata } from 'next';
import MarketingPage from '../../components/MarketingPage';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'Dealership Operations Intelligence Platform | LOTIQ',
  'LOTIQ connects inventory, recon, service, deals, and actions into one operating picture for dealership leaders.',
  '/product',
);

export default function Page() {
  return <MarketingPage
    eyebrow="THE LOTIQ PLATFORM"
    title="One operating picture for every dealership department."
    description="LOTIQ connects inventory, recon, service, deals, and actions so leaders can see the risk and move the work without replacing the systems they already use."
    type="sparkles"
    label="Operations control tower"
    proof="$38.4k profit at risk surfaced"
    features={['Cross-department operating cockpit', 'Evidence-backed AI briefings', 'Action ownership and deadlines', 'Role-based dealership visibility']}
    guide={{
      href: '/blog/best-dealership-software',
      label: 'DEALERSHIP SOFTWARE BUYER’S GUIDE',
      heading: 'Compare dealership software by the work it needs to do.',
      description: 'Map the systems, handoffs, and decisions involved before you choose another tool for the stack.',
    }}
  />;
}
