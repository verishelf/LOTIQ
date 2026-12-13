export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

export const UTM_SESSION_STORAGE_KEY = 'lotiq:first-touch-utms';

type UtmKey = (typeof UTM_KEYS)[number];
export type SafeUtmParams = Partial<Record<UtmKey, string>>;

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

/** Return only validated standard UTM values from a query string. */
export function getSafeUtmParams(search: string): SafeUtmParams {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const safe: SafeUtmParams = {};
  for (const key of UTM_KEYS) {
    const value = sanitizeUtmValue(params.get(key));
    if (value) safe[key] = value;
  }
  return safe;
}

export function serializeSafeUtmParams(search: string): string {
  const safe = getSafeUtmParams(search);
  const params = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = safe[key];
    if (value) params.set(key, value);
  }
  return params.toString();
}

/** Prefer the first campaign touch for this tab; fall back to the current URL. */
export function getUtmAttribution(currentSearch: string, storedSearch = ''): SafeUtmParams {
  const stored = getSafeUtmParams(storedSearch);
  return Object.keys(stored).length > 0 ? stored : getSafeUtmParams(currentSearch);
}

/** Add sanitized attribution to an internal path without forwarding unrelated query data. */
export function withUtmAttribution(path: string, currentSearch: string, storedSearch = ''): string {
  const attribution = getUtmAttribution(currentSearch, storedSearch);
  const params = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = attribution[key];
    if (value) params.set(key, value);
  }
  const query = params.toString();
  if (!query) return path;
  return `${path}${path.includes('?') ? '&' : '?'}${query}`;
}

/** Capture the first sanitized campaign parameters for this browser tab only. */
export function captureFirstTouchUtm(search: string): void {
  if (typeof window === 'undefined') return;
  const safe = serializeSafeUtmParams(search);
  if (!safe) return;
  try {
    if (!window.sessionStorage.getItem(UTM_SESSION_STORAGE_KEY)) {
      window.sessionStorage.setItem(UTM_SESSION_STORAGE_KEY, safe);
    }
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
}

export function getStoredFirstTouchUtm(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.sessionStorage.getItem(UTM_SESSION_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}
