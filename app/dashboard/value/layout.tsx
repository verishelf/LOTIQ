import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Value Tracker',
  description: 'Keep estimated dealership opportunities distinct from measured outcomes in the LOTIQ value tracker.',
};

export default function ValueLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
