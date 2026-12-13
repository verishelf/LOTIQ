import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Inventory Intelligence',
  description: 'Review dealership inventory age, risk, and operating context in the LOTIQ workspace.',
};

export default function InventoryLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
