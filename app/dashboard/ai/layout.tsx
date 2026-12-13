import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'AI Operations Manager',
  description: 'Explore dealership operations questions and evidence-backed signals in the LOTIQ AI workspace.',
};

export default function AiLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
