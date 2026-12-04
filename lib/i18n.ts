export type Locale = 'en' | 'es' | 'fr' | 'pt';

export const locales: Locale[] = ['en', 'es', 'fr', 'pt'];
export const localeLabels: Record<Locale, string> = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português' };
export const localeNames: Record<Locale, string> = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português' };
export const intlLocales: Record<Locale, string> = { en: 'en-US', es: 'es-US', fr: 'fr-CA', pt: 'pt-BR' };

export function localePath(locale: Locale, path = ''): string {
  return locale === 'en' ? path || '/' : `/${locale}${path}`;
}

export function formatCurrency(value: number, locale: Locale, currency = locale === 'pt' ? 'BRL' : locale === 'fr' ? 'CAD' : 'USD') {
  return new Intl.NumberFormat(intlLocales[locale], { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}

export function formatDate(value: Date | string | number, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocales[locale], { dateStyle: 'medium' }).format(new Date(value));
}
