import type { Metadata } from 'next';
import MarketingPage from '../../../components/MarketingPage';
import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'Dealership Inventory Intelligence Software | LOTIQ',
  'See aging inventory, profit risk, recon cost, market position, and the next move with LOTIQ inventory intelligence.',
  '/product/inventory',
);

export default function Page() {
  return <MarketingPage
    eyebrow="PRODUCT · INVENTORY"
    title="Make aging inventory impossible to miss."
    description="See which units are drifting, what the market says, and what action protects margin before a write-down becomes unavoidable."
    type="inventory"
    label="Inventory intelligence"
    proof="BMW X5 · 67 days · $4,280 risk"
    features={['Aging and profit-risk signals', 'Market-aware pricing review', 'Front-line readiness tracking', 'VIN-level evidence and history']}
    guide={{
      href: '/blog/best-dealership-inventory-software',
      label: 'INVENTORY SOFTWARE BUYER’S GUIDE',
      heading: 'Choosing dealership inventory software? Compare the full vehicle workflow.',
      description: 'Use a unit-level checklist for acquisition, pricing, merchandising, aging, and the handoff into recon.',
    }}
  />;
}
