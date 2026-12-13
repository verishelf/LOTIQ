import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Recon Workflow',
  description: 'Review vehicle reconditioning stages, blockers, and next steps in the LOTIQ workspace.',
};

export default function ReconLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
