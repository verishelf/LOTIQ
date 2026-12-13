# LOTIQ dealership profit recovery calculator

## Product decision

Build an embedded **Dealership Profit Recovery Calculator**. It estimates the monthly revenue and gross-profit opportunity created by reducing inventory aging, recon delays, missed service follow-up, and unassigned operational work.

The calculator should give a useful estimate before asking for contact information. It should then exchange the detailed report and dealership-specific recommendations for a qualified lead.

Primary conversion: **Book a dealership operations review**.

Secondary conversion: **Start a LOTIQ workspace**.

## Target users

The calculator is designed for:

- Dealer principals and dealer-group executives
- General managers
- Used-car directors
- Fixed-operations directors
- Service directors
- Recon managers
- BDC and customer-experience leaders

The first version should be written for U.S. dealerships and use dollars, days, and monthly averages. Currency and language can be added later through the existing LOTIQ localization system.

## Recommended placement

Launch the calculator at:

- `/tools/dealership-profit-recovery-calculator`
- A compact version on the homepage under the primary hero
- The automotive recon software page
- The dealership operations software page
- Paid-search landing pages
- Partner and webinar landing pages

Use a dedicated URL so the tool can be indexed, shared, and measured independently.

## User promise

### Headline

**How much profit is your dealership losing to operational delays?**

### Supporting copy

Answer six questions to estimate the monthly opportunity from faster recon, fewer aging vehicles, and better service follow-up.

### Result disclaimer

This is an estimate based on the information entered. It is not an accounting, valuation, or earnings forecast.

## User experience

Use a responsive card-based flow with a progress indicator. Keep the first version to six required questions and two optional questions.

The tool should work in three steps:

1. **Estimate:** collect operational inputs.
2. **Reveal:** show the headline estimate immediately.
3. **Convert:** offer a detailed report or dealership review.

Do not require email before showing the headline estimate. Asking for contact information before showing any value will reduce completion rate.

### Step 1: dealership profile

Ask:

| Field | Type | Required | Default | Validation |
|---|---|---:|---:|---|
| Dealership type | Select | Yes | Franchise | Franchise, independent, dealer group |
| Monthly retail deliveries | Number | Yes | 120 | Integer, 1–5,000 |
| Number of rooftops | Number | No | 1 | Integer, 1–250 |

Use plain language. Add a small note: “Use your average month. A rough estimate is fine.”

### Step 2: inventory and recon

Ask:

| Field | Type | Required | Default | Validation |
|---|---|---:|---:|---|
| Used vehicles acquired per month | Number | Yes | 80 | Integer, 1–5,000 |
| Average days from acquisition to frontline | Number | Yes | 12 | Integer, 1–180 |
| Average gross profit per used vehicle | Currency | Yes | 3,000 | $250–$50,000 |
| Vehicles currently over your aging target | Number | Yes | 15 | Integer, 0–5,000 |

Display a helper below the days field:

> Include inspection, parts, repair, detailing, photos, pricing, and merchandising time.

### Step 3: service follow-up

Ask:

| Field | Type | Required | Default | Validation |
|---|---|---:|---:|---|
| Monthly declined or deferred service opportunities | Number | Yes | 100 | Integer, 0–50,000 |
| Estimated recovery rate with better follow-up | Slider | No | 8% | 1–25% |
| Average recovered repair order value | Currency | No | 450 | $50–$20,000 |

The optional service section can be collapsed under “Add service opportunity data.” If the user skips it, the calculator still produces an inventory and recon result.

## Calculation model

The result should separate **estimated gross-profit opportunity** from **recovered service revenue**. Do not combine them into one unexplained number.

### A. Recon delay opportunity

Inputs:

- `usedVehiclesPerMonth`
- `averageDaysToFrontline`
- `averageGrossPerUsedVehicle`

Assumptions:

- Target time to frontline: `7 days`
- Recoverable delay: `max(0, averageDaysToFrontline - 7)`
- Conservative improvement factor: `15%`
- Estimated recovered days per vehicle: `recoverableDelay * 0.15`
- Estimated monthly gross opportunity: `usedVehiclesPerMonth * averageGrossPerUsedVehicle * 0.015`

The first release should use the fixed conservative factor rather than allowing users to enter an optimistic improvement percentage. Show the assumption in the results detail.

Formula:

```text
reconOpportunity = usedVehiclesPerMonth × averageGrossPerUsedVehicle × 0.015
```

Cap the displayed recon opportunity at `$2,000,000` per month to prevent implausible outputs from producing misleading results.

### B. Aging inventory opportunity

Inputs:

- `vehiclesOverAgingTarget`
- `averageGrossPerUsedVehicle`

Assumptions:

- Recoverable share: `20%`
- Opportunity per affected vehicle: `10%` of average gross

Formula:

```text
agingOpportunity = vehiclesOverAgingTarget × averageGrossPerUsedVehicle × 0.20 × 0.10
```

This is intentionally conservative. Label it as an estimated **gross-profit protection opportunity**, not guaranteed profit.

### C. Service recovery opportunity

Inputs:

- `declinedServiceOpportunities`
- `recoveryRate`
- `averageRepairOrderValue`

Formula:

```text
serviceOpportunity = declinedServiceOpportunities × recoveryRate × averageRepairOrderValue
```

Cap the displayed service opportunity at `$1,000,000` per month.

### D. Total opportunity

```text
totalMonthlyOpportunity = reconOpportunity + agingOpportunity + serviceOpportunity
annualOpportunity = totalMonthlyOpportunity × 12
```

Use rounded display values:

- Under $10,000: nearest $500
- $10,000–$100,000: nearest $1,000
- Over $100,000: nearest $5,000

Keep the exact calculation in analytics and the lead record.

## Results screen

### Primary result

Show one large number:

> **Estimated monthly opportunity: $XX,XXX**

Below it, show:

> Based on the operational inputs you provided, your dealership may have an estimated annual opportunity of **$XXX,XXX**.

Use “estimated opportunity” throughout. Avoid “you are losing” because the model is directional.

### Breakdown cards

Show three cards:

1. **Recon and time-to-frontline**
2. **Aging inventory**
3. **Service follow-up**

Each card should include:

- Monthly estimate
- One input that drove the result
- One LOTIQ workflow that addresses it

Example:

> Recon and time-to-frontline: **$12,000/month**
> 
> Your average vehicle takes 12 days to reach the frontline. LOTIQ helps assign, track, and escalate recon work across departments.

### Confidence treatment

Add a small expandable section:

> How we calculated this

Include the assumptions used, the target seven-day time-to-frontline benchmark, and the conservative recovery factors. Transparency will make the result more credible to dealership operators.

## Lead capture

After showing the headline result, present the lead form in a side-by-side panel on desktop and below the result on mobile.

### Offer

**Get the detailed dealership opportunity report**

The report should include:

- Input summary
- Monthly and annual estimates
- Breakdown by workflow
- Three recommended operating actions
- A CTA to book a dealership operations review

### Required fields

- First name
- Last name
- Work email
- Dealership name
- Job role
- Number of rooftops
- Consent checkbox for product communication

### Optional fields

- Phone number
- Current DMS or CRM
- Biggest operational bottleneck

Job role options:

- Dealer principal / owner
- General manager
- Used-car manager
- Service director
- Fixed-operations director
- Recon manager
- BDC / customer experience
- Other

Use a work-email validation rule. Do not reject common personal domains in the first version, but mark them as lower-priority leads for routing.

### Form CTA

Use a specific button label:

**Send my dealership report**

Avoid “Submit.”

After submission, show:

> Your report is ready. Book a 20-minute dealership operations review to compare this estimate with your actual workflow.

Buttons:

- **Book a review**
- **Start with LOTIQ**

## Lead scoring and routing

Calculate a lead score from the submitted data.

| Signal | Score |
|---|---:|
| Dealer principal, owner, or GM | +30 |
| 3 or more rooftops | +25 |
| 100 or more monthly deliveries | +20 |
| 15 or more vehicles over aging target | +15 |
| Work email | +10 |
| Requested a review | +20 |
| Personal email | -10 |
| Fewer than 20 monthly deliveries | -10 |

Routing:

- **70+:** notify sales immediately and offer calendar booking
- **45–69:** add to dealership operations nurture sequence
- **Below 45:** send the report and educational content

Do not describe the score to the visitor.

## Nurture sequence

If the visitor submits the form but does not book a call:

1. Immediately: send the report.
2. Day 2: send a recon workflow guide.
3. Day 5: send the aging inventory calculator result and explanation.
4. Day 9: send a short product walkthrough.
5. Day 14: invite them to a dealership operations webinar.
6. Day 21: offer a dealership workflow review.

Respect consent and unsubscribe requests. Do not enroll users who did not consent to marketing communication.

## Analytics events

Use a consistent `calculator_` event prefix.

| Event | Properties |
|---|---|
| `calculator_viewed` | `page_path`, `locale`, `traffic_source` |
| `calculator_started` | `page_path`, `locale` |
| `calculator_step_completed` | `step`, `fields_completed` |
| `calculator_result_viewed` | `monthly_opportunity`, `annual_opportunity`, `has_service_data` |
| `calculator_lead_form_viewed` | `monthly_opportunity`, `job_role_if_known` |
| `calculator_lead_submitted` | `lead_score`, `monthly_opportunity`, `job_role`, `rooftops` |
| `calculator_report_downloaded` | `lead_id`, `format` |
| `calculator_review_clicked` | `lead_id`, `monthly_opportunity` |
| `calculator_signup_clicked` | `lead_id`, `monthly_opportunity` |
| `calculator_abandoned` | `last_step`, `fields_completed` |

Never send raw email addresses, phone numbers, or dealership names to analytics tools.

## Data model

Store the calculation separately from the contact record.

### `calculator_submissions`

Suggested fields:

```text
id uuid primary key
dealership_name text
first_name text
last_name text
email text
phone text nullable
job_role text
rooftops integer
monthly_deliveries integer
used_vehicles_per_month integer
average_days_to_frontline integer
average_gross_per_used_vehicle numeric
authorized_aging_units integer
declined_service_opportunities integer
service_recovery_rate numeric
average_repair_order_value numeric
recon_opportunity numeric
aging_opportunity numeric
service_opportunity numeric
total_monthly_opportunity numeric
annual_opportunity numeric
lead_score integer
source text
medium text
campaign text
landing_page text
locale text
consent_marketing boolean
created_at timestamptz
```

The public calculator should only insert a submission through a server-side API route. Do not expose a service-role key in browser code. Apply rate limiting, CAPTCHA or bot protection, and server-side validation.

## Technical implementation

### Front end

- Build as a reusable React component named `DealershipProfitCalculator`
- Keep the calculation pure and testable in `lib/calculator.ts`
- Use controlled inputs with debounced recalculation
- Support keyboard navigation and visible focus states
- Use `aria-live="polite"` for the result number
- Use `inputMode="numeric"` for numeric mobile fields
- Use currency formatting through the existing locale utilities
- Preserve entered values if the user changes steps
- Make the calculator usable without animation

### API

Create a server endpoint such as:

```text
POST /api/leads/calculator
```

The endpoint should:

1. Validate and normalize inputs.
2. Recalculate all values server-side.
3. Reject impossible values.
4. Sanitize text fields.
5. Store the submission.
6. Send the report email through the configured provider.
7. Return a report ID and booking URL.

The server must not trust the client-calculated result.

### Abuse controls

- Rate-limit by IP and email
- Add a hidden honeypot field
- Add CAPTCHA only when abuse thresholds are reached
- Reject repeated identical submissions within a short window
- Log failed validation without storing unnecessary personal data

## Success criteria

After launch, measure the first 30 days against these targets:

- Calculator start rate: at least 20% of calculator page visitors
- Completion rate: at least 45% of starters
- Lead form view rate: at least 70% of result viewers
- Lead form completion rate: at least 20% of form viewers
- Work-email share: at least 60% of submitted leads
- Review-booking rate: at least 5% of submitted leads
- Sales-qualified lead rate: at least 10% of submitted leads

These are starting targets for testing, not promises. Segment every metric by traffic source, landing page, device, locale, and job role.

## Experiments after launch

Run one experiment at a time:

1. “Profit recovery” versus “profit leakage” headline
2. Six-step form versus one-page form
3. Lead capture after result versus before detailed breakdown
4. “Get my report” versus “See my dealership opportunity” CTA
5. Static result versus result with a visual waterfall chart
6. General result versus role-specific result

The calculator should first prove that it creates qualified conversations. Add more inputs only when the data shows that the extra detail improves lead quality or conversion.
