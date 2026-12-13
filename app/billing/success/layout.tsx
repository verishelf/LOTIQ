import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Checkout Complete',
  description: 'Your LOTIQ checkout is complete while the billing notification finishes processing.',
};

export default function BillingSuccessLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
