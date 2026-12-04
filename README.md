# LOTIQ

LOTIQ is a premium dealership operations intelligence MVP. It sits above a dealership's existing DMS, CRM, and inventory systems to surface operational bottlenecks, aging inventory, recon delays, follow-up gaps, and profit leakage.

## Included in this MVP

- High-converting landing page with product positioning, features, pricing, and CTA
- Demo login flow with fictional data disclaimer
- Responsive dealership dashboard shell with collapsible-style responsive navigation
- Overview KPIs, inventory aging trend, AI operations briefing, alerts, and recent activity
- AI Operations Manager chat UI with evidence/confidence indicators
- Inventory intelligence table with aging and profit-risk signals
- Recon Kanban workflow across acquisition, parts, repair, and photography
- Service Opportunities, Deal Pipeline, Action Center, Analytics, and Settings module shells
- Demo data clearly labeled as fictional Northstar Motors data
- `public/manus-routes.json` route manifest

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Next integration steps

The current build intentionally uses mock data for a polished, interactive demo. To connect production services:

1. Add Supabase project credentials as server-side environment variables.
2. Create the multi-tenant schema described in the product brief and enforce `dealership_id` Row Level Security.
3. Replace the demo login action with Supabase Auth.
4. Add server-side API routes for structured AI requests; keep provider keys off the client.
5. Implement CSV parsing, VIN validation, deduplication, and import confirmation.
6. Add integration adapters for DMS, CRM, inventory, and service sources.

Landing-page pricing is a proposed market-informed model: $499 Essentials, $999 Growth, and $1,999 Group per rooftop/month, plus a proposed $1,500 one-time onboarding fee. Final pricing should be validated through customer discovery and integration costs.


## Value Tracker setup

The dashboard Value Tracker stores dealership-scoped impact estimates and recorded outcomes in Supabase. To enable it, run `supabase/impact-ledger.sql` in the SQL editor for the Supabase project after the base schema and data-entry policies are installed. The migration enables row-level security and limits each signed-in user to their linked dealership. Estimates remain separate from confirmed outcomes; LOTIQ does not independently verify data or calculate subscription ROI.

## Demo request setup

The public `/demo` form requires `supabase/marketing-leads.sql`. Run it in the linked Supabase SQL editor before accepting leads. Visitors can insert a consented request but the public client has no permission to read, update, or delete lead records. Review requests in Supabase and assign a team member to respond; the form does not send an email notification. GTM events are pushed to `dataLayer`; configure and test corresponding GA4 tags/triggers in container `GTM-P8ZDLSCQ` before using them as campaign conversions.
