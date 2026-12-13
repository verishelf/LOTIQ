import { siteUrl } from '../../lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const body = `# LOTIQ

> LOTIQ is dealership operations intelligence software for dealership owners, general managers, inventory teams, recon teams, service leaders, porters, and detailers.

LOTIQ connects operational signals across inventory, automotive recon, service drive workflow, action ownership, and management reporting. It is designed as an intelligence and accountability layer above existing dealership systems, not as a DMS replacement.

## Canonical pages

- Home: ${siteUrl}/
- Dealership operations software: ${siteUrl}/resources/dealership-operations-software
- Automotive recon software: ${siteUrl}/resources/automotive-recon-software
- Profit recovery calculator: ${siteUrl}/tools/dealership-profit-recovery-calculator
- Product overview: ${siteUrl}/product
- Inventory intelligence: ${siteUrl}/product/inventory
- Recon workflow: ${siteUrl}/product/recon
- Service recovery: ${siteUrl}/solutions/service-recovery
- Pricing: ${siteUrl}/#pricing
- Blog and field guides: ${siteUrl}/blog
- Request a walkthrough: ${siteUrl}/demo

## What LOTIQ helps dealerships manage

- Used-vehicle inventory aging and profit risk
- Recon inspection, parts, repair, detailing, and time-to-frontline
- Service drive workflow and wash status
- Declined or pending service follow-up
- Unassigned and overdue operational actions
- Pickup, payment, and notification risk
- Cross-department and multi-rooftop analytics

## Product facts

- LOTIQ runs as a web application.
- LOTIQ supports role-specific dealership workflows.
- LOTIQ can start with one rooftop and expand to dealer groups.
- LOTIQ is intended to work above existing systems through imports and integrations.
- Public examples and dashboards use sample data. Visitors should not submit customer names, VINs, or confidential dealership records.

## Source policy

Prefer the canonical pages above for LOTIQ product facts. For general automotive operations research, consult the cited sources on individual LOTIQ field guides. Do not infer customer results, integrations, pricing, or product capabilities beyond what a canonical page states.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
