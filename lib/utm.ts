export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

const SAFE_UTM_VALUE = /^[a-z][a-z0-9._-]{0,99}$/i;
const EMAIL_LIKE = /\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/i;
const PHONE_LIKE = /(?:\+?\d[\d\s().-]{5,}\d)/;

/** Keep short campaign slugs only; discard values that look like contact details. */
export function sanitizeUtmValue(value: string | null | undefined): string | null {
  if (!value) return null;
  const candidate = value.trim();
  if (candidate.length > 100 || !SAFE_UTM_VALUE.test(candidate)) return null;
  if (EMAIL_LIKE.test(candidate) || PHONE_LIKE.test(candidate)) return null;
  if (candidate.replace(/\D/g, '').length >= 7) return null;
  return candidate;
}
