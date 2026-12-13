import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Deal Pipeline',
  description: 'Review dealership opportunity records and connected CDK CRM leads in the LOTIQ workspace.',
};

export default function DealsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
