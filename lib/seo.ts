import type { Metadata } from 'next';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lotiq-lime.vercel.app';
export const siteName = 'LOTIQ';
export const defaultDescription = 'Dealership operations intelligence for inventory, recon, service drive, workflow, and fixed-operations teams.';

export function pageMetadata(title: string, description: string, path: string, social?: { title?: string; description?: string; type?: 'website' | 'article'; spanishPath?: string }): Metadata {
  const url = new URL(path, siteUrl).toString();
  const socialTitle = social?.title || title;
  const socialDescription = social?.description || description;
  return {
    title,
    description,
    alternates: { canonical: url, ...(social?.spanishPath ? { languages: { en: url, es: new URL(social.spanishPath, siteUrl).toString(), 'x-default': url } } : {}) },
    openGraph: { type: social?.type || 'website', url, siteName, title: socialTitle, description: socialDescription, locale: 'en_US' },
    twitter: { card: 'summary', title: socialTitle, description: socialDescription },
  };
}

export function localizedPageMetadata(title: string, description: string, path: string, englishPath: string, social?: { type?: 'website' | 'article'; title?: string; description?: string }): Metadata {
  const url = new URL(path, siteUrl).toString();
  const englishUrl = new URL(englishPath, siteUrl).toString();
  return {
    title,
    description,
    alternates: { canonical: url, languages: { es: url, en: englishUrl, 'x-default': englishUrl } },
    openGraph: { type: social?.type || 'website', url, siteName, title: social?.title || title, description: social?.description || description, locale: 'es_US', alternateLocale: ['en_US'] },
    twitter: { card: 'summary', title: social?.title || title, description: social?.description || description },
  };
}
