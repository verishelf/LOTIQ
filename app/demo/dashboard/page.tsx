import type { Metadata } from 'next';
import PublicDashboardDemo from '../../../components/PublicDashboardDemo';

export const metadata: Metadata = {
  title: 'Interactive Dashboard Sample | LOTIQ',
  description: 'Explore an illustrative LOTIQ dealership operations dashboard using fictional sample data.',
  robots: { index: false, follow: false },
};

export default function PublicDashboardDemoPage() {
  return <PublicDashboardDemo />;
}
