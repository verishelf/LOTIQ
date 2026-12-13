import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Complete Subscription Setup',
  description: 'Continue to secure checkout to activate your LOTIQ dealership workspace subscription.',
};

export default function BillingRequiredLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
