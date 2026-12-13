# LOTIQ 30-Day Traffic Playbook

## Goal

Generate qualified walkthrough requests from dealership owners, general managers, fixed-operations leaders, used-car/inventory managers, and recon managers. Optimize for qualified conversations—not page views. Do not promise savings, recovered revenue, readiness lifts, or verified ROI without validated dealership evidence.

## Site and measurement readiness

- `/demo` is the single clear destination for demo requests. The form asks for a work contact, dealership, role, and operational priority; it captures landing path and campaign UTMs.
- The `marketing_leads` table is insert-only for public visitors. Apply `supabase/marketing-leads.sql` before relying on form submissions; inspect submissions only in the authorized Supabase dashboard.
- CTA and successful-form events enter the GTM data layer as `demo_cta_click` and `demo_request_submitted` without sending form PII. They are not yet confirmed as GA4 conversions: configure and test the intended GA4 property and GTM custom-event triggers first.
- The project contains the requested GTM container ID. Google Ads and Search Console are not connected here, so no campaign or property changes have been made.
- Assign someone to respond to incoming demo requests and agree on a response-time target.

## Four-week plan

**Week 1 — make measurement real.** Confirm the real public domain and Search Console property; apply the lead-table migration; send an internal test request; configure and test GTM/GA4 conversions; check the landing page on mobile; confirm who responds to leads. Start a tightly scoped Google Search test only after the budget and geography are approved.

**Week 2 — answer a high-intent problem.** Publish and share the recon-delay checklist. Link it from the existing recon software and dealership operations resources, and direct interested readers to `/demo`.

**Week 3 — build trust with useful operating guidance.** Publish the service follow-up guide. Share one practical LinkedIn post, then contact a small, carefully verified group of dealership operators with personalized, opt-out-respecting notes.

**Week 4 — learn and refine.** Review search terms, source-to-demo submissions, role fit, response time, and booked conversations. Pause irrelevant queries; improve pages based on actual buyer questions. Do not claim ROI from a small sample.

## Paid search drafts (not launched)

### Campaign A: dealership recon workflow

**Landing pages:** `/resources/dealership-recon-delay-checklist` or `/resources/automotive-recon-software` (separate ad groups and compare qualified requests).

**Phrase/exact keyword themes:** dealership recon software; automotive reconditioning software; used car recon tracking software; dealership recon workflow; vehicle reconditioning management software.

**Negative-keyword themes to review against real query reports:** jobs/careers, mechanic training, consumer car repair, DIY, free templates, auction listings, VIN checks, and vehicle-history searches.

**Ad headline drafts:** Track Dealership Recon Work · Find the Recon Bottleneck · Move Units Toward Frontline · Assign Clear Next Steps · See Your Recon Workflow · Request a LOTIQ Walkthrough.

**Description drafts:** See stage visibility, blockers, and accountable follow-up in a focused LOTIQ walkthrough. / Explore an operating layer designed to connect dealership recon, inventory, and next actions.

### Campaign B: dealership operations visibility

**Landing page:** `/resources/dealership-operations-software`.

**Phrase/exact keyword themes:** dealership operations software; dealer operations platform; automotive dealership workflow software; dealership action tracking software; multi-rooftop operations dashboard.

**Negative-keyword themes to check:** dealership-management jobs, dealer licensing, consumer vehicle shopping, and free automotive software. Review actual search terms before excluding broad terms.

**Ad headline drafts:** Dealership Operations Software · Connect Daily Dealer Work · Put Actions With Owners · See the Work Behind the KPI · One Operating Picture for Dealers · Request a LOTIQ Walkthrough.

**Description drafts:** Connect inventory, recon, service follow-up, and accountable work in one operating view. / See whether LOTIQ fits your dealership. Request a role- and priority-specific walkthrough.

**Spend and targeting remain unset** until the owner approves a maximum monthly budget, target geography, and start date. Use a fixed, capped test; do not optimize to clicks before conversion tracking is verified. Google Ads was not connected or changed.

## Organic publishing cadence

- Week 1: Recon-delay checklist (published in the site code with this delivery).
- Week 2: Service follow-up workflow (published in the site code with this delivery).
- Week 3: Action Center guide—turning exceptions into a named owner, next action, and due date; use only fictional or approved examples.
- Week 4: Inventory-aging review checklist with explicit metric definitions and no implied causal savings claims.

For every article, link to one product/resource page and the demo form. Verify indexing in Search Console after the property is confirmed; indexing is not immediate or guaranteed.

## LinkedIn post draft (not published)

> Recon delays are not one problem. A unit can be waiting on an inspection, a part, a bay, detail, or a handoff—and each needs a different next action. A useful daily review makes the current stage, blocker, owner, and due date visible without turning every vehicle into an escalation. We put together a practical dealership recon delay checklist for teams building that operating rhythm: [link to the LOTIQ guide].

## Direct outreach draft (not sent)

**Subject:** How does your team see what is holding recon up?

Hi [Name] — I’m reaching out because your role at [Dealership] appears connected to [used-car operations / recon / fixed ops]. LOTIQ is building an operations layer for tracking dealership signals, blockers, and owned follow-up across inventory, recon, and service. I’d value 15 minutes to learn how your team currently spots work that is stuck; if it is relevant, I can show a focused walkthrough. Would that be useful?

Personalize and verify each recipient and lawful basis. Honor opt-outs; do not bulk-send or imply an existing relationship.

## Partner / webinar introduction draft (not sent)

Hi [Name] — we are exploring a short practical session for dealership operators on making recon delays and cross-department handoffs easier to see. The format would be a checklist-driven discussion, with no unverified performance claims or customer data. Would a co-hosted educational session be useful to your audience? If so, we can agree the audience, date, promotion, and disclosure before announcing anything.

## UTM and KPI conventions

Example paid-search UTM: `utm_source=google&utm_medium=cpc&utm_campaign=dealer_recon_us&utm_content=rsa_a`. LinkedIn: `utm_source=linkedin&utm_medium=organic&utm_campaign=dealer_recon_us`. Never put names, emails, VINs, or confidential dealership data in UTM values.

Review weekly: sessions by source, demo requests, qualified dealership roles, response time, and booked conversations. Exclude internal tests. Judge paid spend on cost per qualified conversation only after enough conversions exist; with a small sample, report counts and uncertainty rather than confident ROI.

## Ready-to-use tagged link drafts (not launched)

These URLs use non-identifying campaign slugs and the first-party domain. Confirm the destination, audience, copy, owner approval, measurement, and launch gates before using them. They are prepared for implementation only; no ads, posts, or outreach have been launched.

- Paid-search draft to the recon-delay checklist: <https://www.lotiq.shop/resources/dealership-recon-delay-checklist?utm_source=google&utm_medium=cpc&utm_campaign=dealer_recon_us&utm_content=checklist_exact_a>
- LinkedIn organic post draft to the same guide: <https://www.lotiq.shop/resources/dealership-recon-delay-checklist?utm_source=linkedin&utm_medium=organic&utm_campaign=dealer_recon_us&utm_content=checklist_post_a>
- Permission-based email walkthrough draft: <https://www.lotiq.shop/demo?utm_source=email&utm_medium=email&utm_campaign=dealer_recon_us&utm_content=operator_followup_a>

See [`measurement-setup.md`](measurement-setup.md) for the GTM/GA4 event map, testing steps, first-touch attribution behavior, and key-event definitions. Do not put personal or confidential data in a UTM value.

## Launch gates

Paid search is preparation only until the owner approves the exact spending cap, geography, and start date. Public social posting, direct outreach, and partner emails are drafts only until the exact copy, audience/recipient, and timing are approved. Apply the migration and assign a lead responder before relying on the form.


## Additional launch controls

Before accepting real contact details, publish a complete, owner-approved privacy notice that identifies LOTIQ’s privacy contact, retention period, and process for access/correction/deletion; the on-form checkbox records consent to respond but does not replace that notice. The migration enforces a 10-minute repeat-email cooldown and bounded fields, but there is no CAPTCHA or IP-based limit yet. Keep traffic low and do not scale paid acquisition until an appropriate abuse-control step is selected. The form has no alerting; assign an authorized person to review Supabase on a stated cadence or approve a notification destination before promoting the intake.
