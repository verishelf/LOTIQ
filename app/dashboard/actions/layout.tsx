import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Action Center',
  description: 'Review dealership follow-up assigned to owners, priorities, and due dates in the LOTIQ workspace.',
};

export default function ActionsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
