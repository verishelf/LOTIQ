import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Dealership Analytics',
  description: 'Review dealership inventory, recon, service, and workflow trends in the LOTIQ analytics workspace.',
};

export default function AnalyticsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
