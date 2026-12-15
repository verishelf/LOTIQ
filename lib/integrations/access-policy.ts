const MANAGER_ROLES = new Set(['owner', 'admin', 'manager']);
const BILLING_BYPASS_EMAILS = new Set(['frankposada4@icloud.com']);
const ELIGIBLE_BILLING_STATUSES = new Set(['active', 'trialing']);

export function canManageIntegration(role: string | null | undefined): boolean {
  return MANAGER_ROLES.has((role || '').toLowerCase());
}

export function hasIntegrationBillingAccess(status: string | null | undefined, email: string | null | undefined): boolean {
  if (BILLING_BYPASS_EMAILS.has((email || '').toLowerCase())) return true;
  return ELIGIBLE_BILLING_STATUSES.has((status || '').toLowerCase());
}
