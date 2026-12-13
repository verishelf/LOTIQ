# LOTIQ measurement setup

## What the website implements

The site pushes privacy-conscious custom events into the GTM `dataLayer`; it does not send events directly to GA4. The configured container ID is `GTM-P8ZDLSCQ`. A GTM-to-GA4 configuration and validation step is still required in the Google Tag Manager interface before these events will appear in GA4. The connected GA4 access available during this repository update was read-only, and no GTM connector was available, so no account or tag settings have been changed.

| Data-layer event | When it fires | Parameters | Suggested GA4 treatment |
| --- | --- | --- | --- |
| `demo_cta_click` | A visitor clicks a tracked walkthrough link | `cta_location` | Funnel diagnostic; not a key event |
| `demo_request_submitted` | The public walkthrough request is successfully inserted into `marketing_leads` | `form_name=dealership_demo_request` | Key event for a successfully captured request |
| `demo_request_capture_failed` | The form was submitted, but lead capture could not be confirmed | `form_name=dealership_demo_request` | Operational diagnostic; not a key event |
| `calculator_started` | A visitor focuses an input in the calculator | None | Engagement diagnostic; not a key event |
| `calculator_step_completed` | The visitor advances through a calculator step | `step` | Funnel diagnostic; not a key event |
| `calculator_result_viewed` | The visitor completes calculator inputs and opens the result | None | Funnel diagnostic; not a key event |
| `calculator_lead_submitted` | The calculator API confirms a lead row was saved (`captured=true`) | `form_name=profit_recovery_calculator` | Key event for a successfully captured request |
| `calculator_lead_capture_failed` | The calculator report request cannot be saved | None | Operational diagnostic; not a key event |

A successful request means the site has confirmed the lead record was saved. It does **not** mean the lead was qualified, contacted, booked, or closed. Do not label these events as qualified leads or sales. Once LOTIQ chooses its sales CRM and defines those lifecycle stages, record qualified, booked, and closed outcomes from that system using a privacy-reviewed integration and non-identifying event payloads.

## Configure GTM and GA4

1. In GTM, confirm that the published container is `GTM-P8ZDLSCQ` and that its Google tag/configuration points to GA4 property `Lotiq` (property ID `567294378`).
2. Create a Custom Event trigger for each event name in the table above. Keep the spelling and underscores exact. For click and form details, create Data Layer Variables for `cta_location`, `form_name`, and `step` as needed.
3. Add a GA4 Event tag for each trigger. Send the matching event name; map only the listed, non-personal parameters. Do not add form field values, names, email addresses, phone numbers, dealership names, free-text answers, VINs, estimates, calculator inputs, lead scores, or CRM record identifiers to GA4.
4. Before relying on the no-PII event setup, inspect the Google tag's automatic `page_view` configuration. GA4 page views can include the full landing URL in `page_location`; confirm query strings are removed or otherwise scrubbed so unrelated parameters cannot carry personal data. The repository can limit its explicit custom-event payloads, but it cannot validate or change GTM's automatic page-view settings. Never place PII in any URL.
5. Use GTM Preview with an authorized internal test session and GA4 DebugView to verify a tagged landing, a tracked walkthrough click, and successful versus failed lead-capture events. Check that first-touch UTM values are retained through the `/demo` CTA or calculator submission. Use a safe test destination and test identity approved by the site owner; avoid creating production leads accidentally.
6. After observing successful events, mark `demo_request_submitted` and `calculator_lead_submitted` as GA4 key events in Admin / Events. Do not mark button clicks, form starts, calculator progress/results, or failed captures as key events. Validate event counts and deduplicate test traffic before judging campaigns.

## Attribution behavior

The site keeps the first valid `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content` values in tab-scoped `sessionStorage`. Only short, allow-listed campaign slugs are accepted; values that look like contact details or long numeric identifiers are discarded. The tagged walkthrough CTAs pass these values to `/demo`, and the calculator request passes them to its lead API. The calculator API validates values again before storing them. The walkthrough form validates values in the shared client helper before writing to the insert-only lead table. Unrelated query parameters are not forwarded. `supabase/marketing-leads.sql` now also defines database CHECK constraints so direct inserts must use the same slug format; this change is only checked into the repository, not applied to the connected Supabase project. An authorized owner must rerun that SQL before relying on database-side enforcement. The new constraints are `NOT VALID` to avoid scanning legacy rows, but they enforce future inserts and updates.

Use campaign slugs, not names, emails, phone numbers, VINs, customer records, or confidential dealership details, in UTMs. Existing internal calculator estimates are necessary for the report request and are not sent with calculator analytics events.

## Sales follow-up still needs an owner

The public intake writes to Supabase; it does not send an email alert, create a CRM opportunity, or assign a salesperson. LOTIQ still needs to identify its sales CRM, assign an authorized lead-response owner, set a response-time target, and provide a complete owner-approved privacy notice before scaling promotion. The privacy notice should identify the privacy contact, retention period, and access/correction/deletion process. Until these operational details and abuse controls are settled, keep promotion low-volume and review submissions only in the authorized Supabase dashboard.
