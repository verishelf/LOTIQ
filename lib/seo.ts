import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { intlLocales } from './i18n';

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

export function localizedPageMetadata(title: string, description: string, path: string, englishPath: string, social?: { type?: 'website' | 'article'; title?: string; description?: string; locale?: Locale; alternates?: Partial<Record<Locale, string>> }): Metadata {
  const url = new URL(path, siteUrl).toString();
  const englishUrl = new URL(englishPath, siteUrl).toString();
  const locale = social?.locale || 'es';
  const languages = Object.fromEntries(Object.entries(social?.alternates || { [locale]: path, en: englishPath }).map(([code, alternatePath]) => [code, new URL(alternatePath as string, siteUrl).toString()]));
  languages['x-default'] = englishUrl;
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { type: social?.type || 'website', url, siteName, title: social?.title || title, description: social?.description || description, locale: intlLocales[locale].replace('-', '_'), alternateLocale: ['en_US', 'es_US', 'fr_CA', 'pt_BR'].filter(item => item !== intlLocales[locale].replace('-', '_')) },
    twitter: { card: 'summary', title: social?.title || title, description: social?.description || description },
  };
}
