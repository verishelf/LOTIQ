import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Workspace Settings and Integrations',
  description: 'Manage dealership workspace preferences and connected operating systems in LOTIQ.',
};

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
