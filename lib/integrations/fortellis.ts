import { randomUUID } from 'node:crypto';

const TOKEN_URL = 'https://identity.fortellis.io/oauth2/aus1p1ixy7YL8cMq02p7/v1/token';
const LEADS_URL = 'https://api.fortellis.io/cdk/sales/elead/v1/leads/search-delta';

export type FortellisLead = {
  activityId?: string | number;
  leadType?: string;
  createdDate?: string;
  sourceUpType?: string;
  source?: string;
  subSource?: string;
};

export type LeadSearchPage = {
  searchDate?: string;
  totalItems?: number;
  totalPages?: number;
  pageNumber?: number;
  pageSize?: number;
  items: FortellisLead[];
};

export class FortellisError extends Error {
  constructor(message: string, readonly statusCode = 502) {
    super(message);
    this.name = 'FortellisError';
  }
}

let tokenCache: { value: string; expiresAt: number } | null = null;

export function fortellisCredentialsConfigured() {
  return Boolean(process.env.FORTELLIS_API_KEY?.trim() && process.env.FORTELLIS_API_SECRET?.trim());
}

async function fetchWithRetry(url: string, init: RequestInit) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(20_000) });
      if ((response.status === 429 || response.status >= 500) && attempt < 2) {
        await new Promise(resolve => setTimeout(resolve, 350 * (2 ** attempt)));
        continue;
      }
      return response;
    } catch {
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 350 * (2 ** attempt)));
    }
  }
  throw new FortellisError('Fortellis could not be reached. Try again later.', 503);
}

function providerError(status: number, context: 'token' | 'leads') {
  if (context === 'token' && (status === 400 || status === 401 || status === 403)) {
    return new FortellisError('Fortellis rejected the app credentials. Check the server-side API key and secret.', 502);
  }
  if (status === 401) return new FortellisError('Fortellis rejected the access token. Reconnect and retry the sync.', 502);
  if (status === 403) return new FortellisError('Fortellis denied this subscription. Confirm the app and CDK CRM API are approved for this dealership.', 403);
  if (status === 404) return new FortellisError('Fortellis could not find this API subscription. Check the dealership Subscription ID and CDK CRM API activation.', 404);
  if (status === 429) return new FortellisError('Fortellis rate-limited the request. The sync can be retried later.', 429);
  if (status >= 500) return new FortellisError('Fortellis is temporarily unavailable. Try again later.', 503);
  return new FortellisError('Fortellis rejected the request. Check the Subscription ID and API activation.', 502);
}

async function getAccessToken(forceRefresh = false): Promise<string> {
  if (!fortellisCredentialsConfigured()) {
    throw new FortellisError('Fortellis app credentials are not configured on the server.', 503);
  }
  if (!forceRefresh && tokenCache && tokenCache.expiresAt > Date.now() + 60_000) return tokenCache.value;

  const apiKey = process.env.FORTELLIS_API_KEY!.trim();
  const apiSecret = process.env.FORTELLIS_API_SECRET!.trim();
  const basic = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
  const body = new URLSearchParams({ grant_type: 'client_credentials', scope: 'anonymous' });
  const response = await fetchWithRetry(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      Accept: 'application/json',
      'Cache-Control': 'no-cache',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });
  if (!response.ok) throw providerError(response.status, 'token');

  const payload = await response.json().catch(() => null) as { access_token?: string; expires_in?: number } | null;
  if (!payload?.access_token) throw new FortellisError('Fortellis returned an invalid access-token response.', 502);
  const lifetimeSeconds = Number(payload.expires_in) || 3600;
  tokenCache = { value: payload.access_token, expiresAt: Date.now() + lifetimeSeconds * 1000 };
  return payload.access_token;
}

export async function searchFortellisLeads(subscriptionId: string, since: string, page: number, pageSize: number): Promise<LeadSearchPage> {
  const url = new URL(LEADS_URL);
  url.search = new URLSearchParams({ since, page: String(page), pageSize: String(pageSize) }).toString();

  const makeRequest = async (token: string) => fetchWithRetry(url.toString(), {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Subscription-Id': subscriptionId,
      'Request-Id': randomUUID(),
      Accept: 'application/json',
    },
  });

  let response = await makeRequest(await getAccessToken());
  if (response.status === 401) {
    tokenCache = null;
    response = await makeRequest(await getAccessToken(true));
  }
  if (!response.ok) throw providerError(response.status, 'leads');

  const payload = await response.json().catch(() => null) as LeadSearchPage | null;
  if (!payload || !Array.isArray(payload.items)) {
    throw new FortellisError('Fortellis returned an unexpected lead-search response.', 502);
  }
  return payload;
}
