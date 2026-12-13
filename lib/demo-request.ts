export function getDemoDashboardDestination(leadSaved: boolean): string {
  return leadSaved
    ? '/demo/dashboard'
    : '/demo/dashboard?lead_capture=unavailable';
}
