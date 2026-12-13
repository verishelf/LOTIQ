import type { Metadata } from 'next';
import PublicDashboardDemo from '../../../components/PublicDashboardDemo';
import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = {
  ...pageMetadata(
    'Interactive Dashboard Sample | LOTIQ',
    'Explore an illustrative LOTIQ dealership operations dashboard using fictional sample data.',
    '/demo/dashboard',
  ),
  robots: { index: false, follow: false },
};

export default function PublicDashboardDemoPage() {
  return <PublicDashboardDemo />;
}
