# LOTIQ Luxury Dealership Lead Generation Plan

## Implementation

Add a static, content-rich Next.js App Router page at `/resources/luxury-exotic-dealership-operations`, reusing the existing `SeoGuidePage` component, typography, navigation, footer, and CTA patterns. Position LOTIQ for luxury and exotic dealership operators without implying manufacturer endorsement or promising unverified financial results. Focus content on inventory, recon stages, service follow-up, cross-department handoffs, ownership, and working above existing systems. Add route-specific metadata, the public route manifest entry, and the generated sitemap entry. Link to the page from the existing dealership-operations resource page.

Preserve campaign attribution when a visitor moves from a content page to `/demo`, so the current form can store the original campaign UTMs in `marketing_leads`. The existing form already stores UTM fields and landing path. Use only short, safe campaign slugs from the five standard UTM keys; discard malformed or contact-like values and do not forward arbitrary query parameters.

The prospecting pilot is an initial 15-dealership research set: five in each of Florida, California, and New York, spanning requested luxury brands and exotic retailers. Save the source-backed company contact channels as CSV and prepare an outbound email draft plus a walkthrough-response draft. Research and drafting do not authorize sending. Do not guess email addresses or submit contact forms without final recipient-and-copy approval.

For the public slide-out menu refinement, keep the existing fixed header, portal-based drawer, brand palette, and language destinations. Give the drawer's primary demo CTA a dedicated, full-width, high-contrast touch target. Replace the always-visible language tiles with a collapsed native disclosure dropdown that retains the existing locale links and closes the drawer after selection.

Add a static blog index at `/blog` and three distinct buyer-intent guides: `/blog/best-dealership-software` for broad category selection, `/blog/best-dealership-inventory-software` for inventory workflows, and `/blog/best-auto-recon-software` for reconditioning workflows. Use natural search phrasing in unique titles and headings without unsupported LOTIQ #1 or market-leader claims, or guarantees of Google rankings. Distinguish LOTIQ as an operations-intelligence layer, not a DMS replacement. Publish original checklists and evaluation criteria, link vendor-specific statements to official sources, and cross-link relevant LOTIQ resources. Make every article statically rendered with unique metadata, canonical/social tags, Article structured data, and add all four routes to the sitemap, route manifest, and footer navigation. Do not invent integrations, comparative test results, or performance claims.

Link the four core product pages into the blog topic cluster: the platform overview and AI Operations page point to the broad dealership-software guide; Inventory points to its inventory-software guide; Recon points to the auto-recon guide. Add an optional, contextual buyer-guide callout to the shared `MarketingPage` component so links are present in server-rendered HTML and preserve existing page copy, metadata, and CTAs.

## Dependencies and limits

Production email automation requires a user-selected sending service/account, sender address/name and business mailing address, and a responsible lead responder. The current form checkbox authorizes a response to the requested walkthrough only; it does not authorize a newsletter or nurture sequence. Automated CRM sync and lead-owner assignment remain unset until a CRM and an owner/routing rule are selected. No leads will be sent to third parties until those integrations are authorized.

## Project structure

- `app/resources/`: static, public SEO landing pages; add the luxury/exotic dealership route here.
- `app/blog/`: static public index and focused dealership-software buying guides with unique route metadata.
- `lib/blog.ts`: typed editorial content, source references, keywords, publication dates, and related routes.
- `components/BlogArticle.tsx`: shared server-rendered article shell, citations, navigation, tracked CTA, and Article/Breadcrumb structured data.
- `components/SeoGuidePage.tsx`: shared resource-page layout, structured data, navigation, and CTA.
- `components/LandingNav.tsx`: public desktop navigation and portal-based mobile slide-out drawer.
- `app/globals.css`: shared design tokens and responsive public navigation styles.
- `components/DemoRequestForm.tsx` and `lib/supabase.ts`: current insert-only form submission and campaign capture; public security remains insert-only.
- `public/manus-routes.json`: public route manifest.
- `marketing/`: source-backed prospect CSV and draft outreach copy; no outbound execution.

## CDK CRM / Fortellis connector

Implement CDK CRM (formerly Elead) as LOTIQ's first real CRM connector, conditional on the pilot dealership having an active Fortellis subscription. Keep the integration backend-only: use Fortellis client-credentials OAuth with server-side app credentials, require the dealership's active `Subscription-Id`, and never expose tokens or secrets to the browser. The Settings UI must read persisted connection and sync state, accept a dealership subscription ID only after the app is activated for that dealership, and trigger real sync handlers. Leave other catalog entries visibly unavailable rather than showing simulated Connect or Sync success.

Import the read-only `CDK CRM Get Sales Leads` delta feed at `https://api.fortellis.io/cdk/sales/elead/v1/leads/search-delta`. The feed requires `page`, `pageSize`, and UTC `since`, with `since` limited to the prior seven days. Start with a near-seven-day bootstrap and run an overlap-window incremental sync. Page results, idempotently upsert using the provider `activityId`, and persist run results and last-success time. Add daily Vercel scheduling protected by `CRON_SECRET`; expose failures honestly. Add dealership-scoped `integration_connections`, `integration_sync_runs`, and minimal `cdk_crm_leads` storage with RLS. Do not copy full provider payloads or personally identifying customer contact fields. Keep lead owner assignment out of scope until the user selects a routing rule and accountable owner.

The backend reuses the existing Supabase Auth validation, Supabase service-role persistence, and Next.js Route Handler patterns. `supabase/migrations/` contains the additive SQL migration; `lib/integrations/fortellis.ts` owns OAuth and API calls; `app/api/integrations/cdk/` owns authenticated setup/manual sync/cron endpoints; `components/IntegrationsPage.tsx` renders only persisted connector state; `.env.example` and `docs/integrations/cdk-crm-setup.md` document required deployment configuration.
