# LOTIQ Luxury Dealership Lead Generation Plan

## Implementation

Add a static, content-rich Next.js App Router page at `/resources/luxury-exotic-dealership-operations`, reusing the existing `SeoGuidePage` component, typography, navigation, footer, and CTA patterns. Position LOTIQ for luxury and exotic dealership operators without implying manufacturer endorsement or promising unverified financial results. Focus content on inventory, recon stages, service follow-up, cross-department handoffs, ownership, and working above existing systems. Add route-specific metadata, the public route manifest entry, and the generated sitemap entry. Link to the page from the existing dealership-operations resource page.

Preserve campaign attribution when a visitor moves from a content page to `/demo`, so the current form can store the original campaign UTMs in `marketing_leads`. The existing form already stores UTM fields and landing path. Use only short, safe campaign slugs from the five standard UTM keys; discard malformed or contact-like values and do not forward arbitrary query parameters.

The prospecting pilot is an initial 15-dealership research set: five in each of Florida, California, and New York, spanning requested luxury brands and exotic retailers. Save the source-backed company contact channels as CSV and prepare an outbound email draft plus a walkthrough-response draft. Research and drafting do not authorize sending. Do not guess email addresses or submit contact forms without final recipient-and-copy approval.

## Dependencies and limits

Production email automation requires a user-selected sending service/account, sender address/name and business mailing address, and a responsible lead responder. The current form checkbox authorizes a response to the requested walkthrough only; it does not authorize a newsletter or nurture sequence. Automated CRM sync and lead-owner assignment remain unset until a CRM and an owner/routing rule are selected. No leads will be sent to third parties until those integrations are authorized.

## Project structure

- `app/resources/`: static, public SEO landing pages; add the luxury/exotic dealership route here.
- `components/SeoGuidePage.tsx`: shared resource-page layout, structured data, navigation, and CTA.
- `components/`: add a small attribution-preserving demo link if required.
- `components/DemoRequestForm.tsx` and `lib/supabase.ts`: current insert-only form submission and campaign capture; public security remains insert-only.
- `public/manus-routes.json`: public route manifest.
- `marketing/`: source-backed prospect CSV and draft outreach copy; no outbound execution.
