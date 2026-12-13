import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Checkout Canceled',
  description: 'No payment was made; you can return to LOTIQ pricing or continue checkout later.',
};

export default function BillingCancelLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
