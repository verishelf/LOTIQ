import type { Metadata } from 'next';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lotiq-lime.vercel.app';
export const siteName = 'LOTIQ';
export const defaultDescription = 'Dealership operations intelligence for inventory, recon, service drive, workflow, and fixed-operations teams.';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteUrl).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName, title, description, locale: 'en_US' },
    twitter: { card: 'summary', title, description },
  };
}
