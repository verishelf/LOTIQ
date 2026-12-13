import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Service Drive Operations',
  description: 'Coordinate dealership service appointments, inspections, handoffs, and follow-up in the LOTIQ workspace.',
};

export default function ServiceLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
