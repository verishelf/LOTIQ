# LOTIQ AI-search citation content strategy

LO​​TIQ should earn AI-search citations by becoming a dependable, independently useful source for dealership workflow questions. The practical approach is to keep the current technical SEO foundation, publish fewer pages with stronger first-party evidence, make every important claim easy to verify on the page, and connect each topic to a clear dealership role and operating decision.

This plan is designed for LOTIQ’s existing positioning: dealership operations intelligence above existing systems, with coverage across inventory, automotive recon, service drive, fixed operations, action ownership, workflow, analytics, pricing, and the profit-recovery calculator.

## Strategy in one sentence

Build a small set of canonical dealership operating guides and tools, then support them with original dealership data, named expert review, transparent methods, stable internal links, and practical answers that an AI system can quote without needing missing context.

## What search guidance supports

Google says its generative Search features use core Search systems, retrieval-augmented generation, and query fan-out to retrieve relevant pages and show prominent links that support generated answers. Google also says the same SEO foundations remain relevant: crawlability, indexing, clear structure, accurate metadata, and valuable content.[1]

Google’s current guidance gives unusual weight to non-commodity content. It recommends first-hand perspectives, accurate and current information, clear organization, and content that adds something beyond a rewrite of material already available elsewhere.[1] Google’s people-first guidance asks whether a page contains original information, research, analysis, substantial coverage, demonstrated expertise, and a satisfying answer for the intended audience.[2]

Bing’s webmaster guidance explicitly covers Bing search, Copilot, and grounding results. It recommends crawlable internal links, canonical URLs, sitemaps, efficient rendering, clear HTML structure, accurate structured data, explicit definitions, consistent entity names, focused URLs, early answers, and content that can be verified independently on the URL itself.[3]

Structured data can give search systems explicit clues about page meaning, but it must describe visible content accurately. Google recommends complete, accurate markup over a larger amount of incomplete markup and recommends JSON-LD when practical.[4]

These sources support a citation strategy. They do not promise that any page will be cited. LOTIQ should optimize for eligibility, clarity, evidence, and usefulness rather than attempt to manipulate an answer engine with repeated phrases or a large volume of thin pages.

## LOTIQ’s source position

Every public page should make this distinction clear:

> LOTIQ is an operations-intelligence and accountability layer for dealership teams. It is designed to work above existing dealership systems and is not a DMS replacement. Integration scope, data availability, pricing, and workflow behavior depend on the dealership’s configuration.

This statement should appear in the relevant product and comparison content because it prevents an AI system or buyer from inferring a broader claim than LOTIQ makes. It also gives the brand a stable entity definition across the site.

Use the existing `/llms.txt` as the short machine-readable brief. Keep it aligned with the visible canonical pages. Do not use it as a substitute for public HTML, structured content, source links, or an accessible sitemap.

## Target keyword and entity map

The map below connects a search phrase to the entity that should answer it, the user’s decision, and the canonical LOTIQ destination. Each cluster should have one primary page. Supporting pages should answer a narrower question and link back to the primary page.

| Cluster | Primary keyword family | Searcher and decision | Canonical destination | Supporting evidence |
| --- | --- | --- | --- | --- |
| Dealership operations | dealership operations software; dealership management workflow; dealership operations platform | GM or owner wants visibility across departments and rooftops | `/resources/dealership-operations-software` | Operating model, role map, handoff definitions, implementation checklist |
| Dealership software selection | best dealership software; automotive dealership software; dealer software comparison | Buyer needs a fair evaluation framework | `/blog/best-dealership-software` | Scenario-based scorecard, system-of-record map, implementation questions |
| Inventory operations | dealership inventory management software; dealer inventory software; used-car inventory management | Used-car or inventory manager needs unit-level visibility and aging actions | `/product/inventory` and `/blog/best-dealership-inventory-software` | Unit records, aging definitions, pricing context, merchandising handoffs |
| Inventory aging | used-car inventory aging; dealership aged inventory; aged vehicle strategy | Manager needs to identify stalled or margin-risk units | `/blog/used-car-inventory-aging` | LOTIQ calculator inputs, anonymized aging distribution, intervention log |
| Automotive recon | auto recon software; automotive reconditioning software; dealership recon software | Used-car manager or recon lead needs stage, owner, blocker, and readiness visibility | `/resources/automotive-recon-software` and `/product/recon` | Stage dictionary, timestamp definitions, delay taxonomy, workflow examples |
| Recon checklist | used-car reconditioning checklist; frontline-ready checklist; dealership recon process | Team needs a repeatable intake-to-ready process | `/blog/used-car-reconditioning-checklist` | Checklist template, exception examples, quality-control sign-off |
| Recon delays | dealership recon delays; time to frontline; parts delay in recon | Manager wants to find where time is being lost | `/resources/dealership-recon-delay-checklist` | Delay reason codes, stage-clock method, sample analysis |
| Service drive | dealership service drive workflow; service lane process; service department workflow | Service leader wants clean handoffs from appointment to pickup | `/blog/dealership-service-drive-workflow` and `/resources/dealership-service-follow-up-workflow` | Handoff map, authorization states, customer update policy |
| Service recovery | declined service follow-up; dealership service follow-up; service recovery workflow | BDC or service leader wants accountable follow-up | `/solutions/service-recovery` | Follow-up queue definitions, attempt outcomes, consent and ownership rules |
| Fixed operations | dealership fixed ops KPIs; service department KPIs; parts department metrics | Fixed-ops leader needs a scorecard tied to action | `/blog/dealership-fixed-ops-kpis` | Metric dictionary, source fields, review cadence, exception examples |
| Absorption | dealership service absorption; fixed operations absorption formula | GM or controller needs a defined formula and review method | `/blog/dealership-service-absorption` | Formula, numerator and expense-base definitions, worked example |
| Parts | dealership parts inventory management; parts obsolescence; service parts availability | Parts leader wants to connect inventory to repair-order flow | `/blog/dealership-parts-inventory-management` | Fill and lost-sales definitions, special-order aging, workflow links |
| Analytics | dealership operations analytics; dealer performance dashboard; dealership KPI dashboard | Owner or GM needs cross-department decisions | `/solutions/analytics` | Metric lineage, role views, dashboard screenshots using clearly labeled sample data |
| Workflow and accountability | dealership workflow software; dealership task management; overdue dealership tasks | Department leader needs ownership and escalation | `/solutions/action-center` | Action-state model, assignment rules, escalation examples |
| Pricing and profit | dealership profit recovery; dealership pricing calculator; used-car margin recovery | Operator wants to estimate recoverable value and next actions | `/tools/dealership-profit-recovery-calculator` | Formula, assumptions, sensitivity cases, downloadable result explanation |
| Integrations | dealership software integrations; DMS integration for dealership operations | Buyer needs to understand data boundaries and implementation | `/solutions/integrations` | Source-of-truth map, import/integration contract, failure handling |
| Luxury and exotic | luxury dealership operations; exotic dealership workflow | Specialist store needs a role and process-specific operating model | `/resources/luxury-exotic-dealership-operations` | Appointment, inventory, detail, transport, customer-experience workflow |

### Entity rules

Use the same names on every page:

- **Organization:** LOTIQ.
- **Product category:** dealership operations intelligence software.
- **Product role:** operations-intelligence and accountability layer above existing systems.
- **Primary users:** dealership owners, general managers, inventory managers, used-car managers, recon leads, service managers, parts managers, BDC or follow-up teams, porters, detailers, and group operators.
- **Operational entities:** vehicle unit, inventory record, recon job, stage, blocker, repair order, appointment, service recommendation, action, owner, location, rooftop, and metric definition.
- **Core decisions:** acquire, price, approve, assign, escalate, release, frontline-ready, follow up, and recover profit.

Do not alternate between “dealer,” “dealership,” “automotive retailer,” and “store” in ways that obscure the entity. Variation is natural in prose, but headings, definitions, schema, and internal anchors should remain consistent.

## Priority topic clusters

### 1. Dealership operations intelligence

This is the category hub. It should answer what dealership operations software is, which workflows it covers, how it differs from a DMS, how data ownership works, and how a store can start with one rooftop. It should link to inventory, recon, service recovery, analytics, integrations, pricing, and the calculator.

The evidence standard is a visible operating model. Show a source-of-truth map, a role-to-action map, and a sample escalation path. Do not claim universal integration coverage or customer results without supporting evidence.

### 2. Automotive recon and frontline readiness

This is LOTIQ’s strongest opportunity for original content because the topic contains many operational states that generic software pages flatten into “in recon.” Define the stage dictionary, the difference between active work and waiting, the clocks used for aging, and the evidence required before a unit is frontline-ready.

Publish one canonical recon guide, one checklist, one delay diagnostic, and one original benchmark or anonymized data report. Keep the number of pages limited. The supporting pages should answer different decisions, not repeat the same buyer’s guide with a new keyword.

### 3. Inventory aging and profit recovery

Connect inventory visibility to action. Define aging by the dealership’s chosen clock, such as days since acquisition or days since frontline-ready, rather than presenting one universal definition. Show how managers move from an aged-unit list to a decision about pricing, recon, merchandising, wholesale, or escalation.

The calculator should explain its inputs, formula, assumptions, output, and limitations in crawlable text. The tool’s result should link to the relevant workflow guide and invite a walkthrough without requiring a form before the useful answer appears.

### 4. Service drive, follow-up, and fixed operations

Service content should answer the handoffs that determine whether work progresses: appointment, check-in, inspection, estimate, authorization, repair, customer update, payment, and pickup. Fixed-ops content should pair financial measures with work-level signals so a reader can trace a number to an operational record.

This cluster should use NADA and other authoritative industry sources for definitions, while LOTIQ adds workflow interpretation, metric lineage, and implementation examples. Vendor research should be labeled as vendor research rather than presented as neutral market evidence.

### 5. Integrations, governance, and rollout

AI answers often need a plain explanation of what a tool does with existing systems. Publish content that states what LOTIQ reads, what it writes, what remains authoritative, how stale or missing data is shown, and how a one-rooftop pilot expands to a group.

This content reduces inaccurate product summaries and improves qualified conversion because it answers the buyer’s implementation risk before a demo.

## Citation-worthy content formats

### Field guides with answer blocks

Each guide should open with a direct definition and a short answer block. The block should state the decision, the relevant steps, and any local-definition caveat. Follow it with the detailed explanation, examples, source links, and related pages.

Recommended page pattern:

1. Definition or answer in the first 80–120 words.
2. “What this means for a dealership” with role-specific interpretation.
3. A visible workflow or metric table.
4. Example using clearly labeled fictional or anonymized data.
5. Implementation checklist.
6. Source notes and last-reviewed date.
7. Related canonical pages and a relevant CTA.

### Original operational research

Create one quarterly report from first-party, permissioned, aggregated dealership data. Useful subjects include recon delay reasons, age-to-frontline distribution, unresolved action age, service follow-up outcomes, or the share of vehicles waiting for parts or approval.

The report needs a methods section, population and period, inclusion rules, exclusions, unit of analysis, missing-data treatment, definitions, and a downloadable table. Use ranges or grouped results when confidentiality requires it. Never imply that a LOTIQ customer result is an industry benchmark unless the sample and method support that wording.

### Calculators and diagnostic tools

The profit-recovery calculator should be a real tool, not a form wrapped in marketing copy. Publish the formula and assumptions in HTML, show the user’s inputs and output, provide a sensitivity view, and explain which operational actions could change the result. Add `SoftwareApplication` or `WebApplication` only when it accurately describes the visible tool. Do not add hidden facts to schema.

### Checklists and templates

A recon checklist, service-drive handoff map, metric dictionary, and source-of-truth worksheet are useful linkable assets. Make them downloadable only after the page contains the full usable version. A PDF or spreadsheet can supplement the HTML, but it should not be the only place where the answer exists.

### Comparison and buyer frameworks

Use criteria-based comparisons when independent testing is unavailable. Compare workflows, data boundaries, permissions, integrations, reporting definitions, implementation effort, and exception handling. Do not publish a “best” ranking supported only by vendor descriptions. Where a vendor describes its own capability, attribute it directly and label it as a vendor claim.

### FAQs tied to the page’s actual content

Use questions that a dealership role would ask after reading the page. Keep answers concise and complete. The visible FAQ must match the FAQ schema. Do not add a large hidden FAQ block for keyword coverage.

## Page templates

### Guide template

- **Title:** Use the task and audience, such as “Dealership Recon Workflow: From Intake to Frontline-Ready.”
- **Opening answer:** Define the workflow and state the first operating decision.
- **Role map:** Identify who owns each step.
- **State map:** Separate active, waiting, blocked, approved, complete, and ready states.
- **Evidence:** Add a source link for external facts and a first-party example for the operating recommendation.
- **Implementation:** Give a short sequence that a store can test.
- **Schema:** `Article`, `BreadcrumbList`, `Organization`, and `FAQPage` only when visible content qualifies. Add `HowTo` only if the page is truly a step-by-step procedure and the markup is accurate.
- **CTA:** Link to the relevant product view or calculator. Use “Request a LOTIQ walkthrough” after the useful content.

### Comparison template

- **Opening:** Explain that the best fit depends on the workflow and system boundaries.
- **Criteria table:** Workflow coverage, record ownership, integrations, permissions, timestamps, exception handling, reporting, implementation, and support.
- **Scenario tests:** Give three to five dealership scenarios that a buyer can run with every vendor.
- **Evidence labels:** Separate independent evidence, vendor-described capability, and LOTIQ’s own product facts.
- **Schema:** `Article`, `BreadcrumbList`, and `ItemList` only if the list is a genuine visible list. Do not use fake review or aggregate-rating markup.
- **CTA:** Use a scenario-based walkthrough rather than an unsupported “we are #1” claim.

### Calculator template

- **Opening:** State what the calculator estimates and what it does not decide.
- **Inputs:** Explain each field and unit.
- **Formula:** Show the formula in text.
- **Worked example:** Use fictional numbers and label them.
- **Sensitivity:** Show how the result changes when one assumption changes.
- **Action map:** Link each output to an operational question.
- **Schema:** Use `SoftwareApplication` or `WebApplication` only for the visible tool, with accurate operating system and application category values. Use `FAQPage` only for visible FAQs.
- **CTA:** Offer a walkthrough that uses the dealership’s own definitions and data.

### Original research template

- **Title:** Name the population, period, and subject.
- **Top finding:** State the finding with its denominator and period.
- **Data table:** Show the result in a readable HTML table.
- **Method:** Explain sampling, data extraction, definitions, exclusions, and privacy treatment.
- **Interpretation:** Explain what the result may help a manager investigate. Do not turn a correlation into a causal claim.
- **Reproduction:** Provide a downloadable aggregate table or a clear calculation description.
- **Review:** Name the author and reviewer, with relevant dealership or data experience.
- **Schema:** `Article`, `Dataset` where the dataset is genuinely published, `BreadcrumbList`, and `Organization`.
- **CTA:** Link to the relevant diagnostic tool or product workflow.

### FAQ template

- One question per section.
- Answer in the first sentence.
- Define local terms such as “aged,” “frontline-ready,” “approved,” and “waiting.”
- Include a date or review note when the answer can change.
- Link to the canonical guide for details.
- Keep the FAQ subordinate to useful page content. It should not be the whole page.

## First-party evidence requirements

Citation-worthy LOTIQ content needs evidence that competitors cannot reproduce by paraphrasing public sources. Build an evidence library with the following fields:

| Evidence type | Minimum record | How to publish safely |
| --- | --- | --- |
| Workflow observation | Role, step, system, decision, failure mode, date | Anonymize the dealership and describe the observation as a field note |
| Aggregated product data | Population, period, unit, metric definition, sample size | Publish grouped results with methodology and suppression rules |
| Customer implementation | Before state, intervention, after state, measurement period | Obtain written permission; separate customer-reported results from LOTIQ analysis |
| Expert review | Reviewer name, role, relevant experience, review date, scope | Add a byline and reviewer note on the page |
| Product demonstration | Feature, configuration, sample data status, date checked | Label sample data and avoid implying every account has the same setup |
| Calculator model | Formula, assumptions, units, sensitivity cases | Show the full model on the public page |
| Industry source | Publisher, title, date, exact claim supported | Link directly and quote or paraphrase accurately |

Use fictional data for public screenshots unless a customer has approved disclosure. The existing site already says that public examples use sample data and that visitors should not submit customer names, VINs, or confidential records. Repeat that instruction on tools and demo pages where a user could otherwise misunderstand the data boundary.

## Source and citation policy

Each article should include a short “Sources and notes” section. Cite external facts next to the sentence they support, then repeat the source in the page’s source list if the current renderer requires it. Keep the source hierarchy explicit:

1. Government, regulator, standards body, or official documentation for definitions and requirements.
2. Industry associations such as NADA for dealership operating concepts and training topics.
3. Named research organizations or primary studies for survey findings and market data.
4. Company-published research or vendor product pages for that company’s own claims, clearly labeled.
5. LOTIQ first-party observations and aggregated data for LOTIQ’s operating analysis.
6. Secondary commentary only for context, never as the sole support for an important claim.

For every numerical claim, record the period, population, unit, denominator, and source. Do not use a vendor’s marketing statement as independent proof of performance. Do not cite a search result snippet. Link to the source page or source document.

Every LOTIQ product claim should be supported by a canonical product or resource page. If an integration, role, feature, price, or result varies by configuration, say so on the page. Do not let structured data, `llms.txt`, metadata, or an AI summary state more than visible page content supports.

## Internal-linking and entity-linking plan

Use a hub-and-spoke structure with stable, descriptive anchors:

- `/resources/dealership-operations-software` links to inventory, recon, service recovery, analytics, integrations, the calculator, and demo.
- `/resources/automotive-recon-software` links to `/product/recon`, the recon checklist, recon delay checklist, inventory aging, and the calculator.
- `/blog/best-dealership-inventory-software` links to inventory, aging, recon, pricing, and merchandising pages.
- `/blog/dealership-service-drive-workflow` links to fixed ops KPIs, service follow-up, parts inventory, and service recovery.
- `/tools/dealership-profit-recovery-calculator` links back to inventory aging, recon delays, analytics, and the relevant product pages.
- Every article links to one parent hub, two directly related pages, and one action-oriented tool or product page.

Use anchors that name the destination, such as “used-car inventory aging review” or “dealership service follow-up workflow.” Avoid repeated generic anchors such as “learn more.” Keep links in the body near the relevant concept, not only in a footer.

For entity linking, use consistent `@id` values for LOTIQ, the website, the product, and the canonical page. Add `sameAs` only for verified LOTIQ profiles. Connect `Article.author` to a real author or reviewer profile. Make schema match visible content. Validate representative pages with Google’s Rich Results Test and monitor Search Console after release.[4]

## 90-day publishing cadence

The cadence assumes one strong public release each week, with a research or update week used when first-party evidence needs to be collected. A smaller, well-supported program is preferable to mass-producing keyword variants.

| Week | Release | Evidence needed | Main internal links | Primary conversion |
| --- | --- | --- | --- | --- |
| 1 | Refresh dealership operations hub | Product facts, role map, system-boundary diagram | All cluster hubs | Walkthrough |
| 2 | Recon stage and blocker dictionary | LOTIQ workflow definitions and reviewer sign-off | Recon product, checklist, delay guide | Recon walkthrough |
| 3 | Used-car inventory aging method | Aging definition and fictional worked example | Inventory, calculator, recon | Calculator |
| 4 | Service-drive handoff map | Service workflow review and source notes | Service follow-up, fixed ops KPIs | Service recovery walkthrough |
| 5 | Profit-recovery calculator explanation page | Formula, assumptions, sensitivity cases | Aging, pricing, analytics | Calculator completion |
| 6 | Dealership KPI dictionary | Metric owners, numerator, denominator, source fields | Analytics, fixed ops, parts | Analytics walkthrough |
| 7 | Recon delay checklist | Delay taxonomy and sample analysis | Recon hub, inventory, calculator | Recon walkthrough |
| 8 | Integrations and source-of-truth guide | Integration boundaries and failure states | Operations hub, product, demo | Demo |
| 9 | Original report: recon delay patterns | Permissioned aggregate data and methods | Recon guide, delay checklist | Report download or walkthrough |
| 10 | Parts-to-repair-order workflow guide | Parts definitions and service handoff review | Parts article, service workflow, fixed ops | Fixed-ops walkthrough |
| 11 | Buyer comparison update | Scenario scorecard and vendor-source labels | Best-software, inventory, recon | Buyer walkthrough |
| 12 | Multilingual adaptation of top three pages | Human review by native or expert editor | Locale equivalents and language switcher | Localized demo |
| 13 | Research update and content refresh | Search Console, Bing Webmaster Tools, citation log | Highest-performing pages | Conversion CTA |

During every week, complete these maintenance tasks:

- Inspect indexing, canonical, sitemap, robots, and raw HTML on the released page.
- Add the page to the appropriate hub and at least two existing related pages.
- Record the date, source set, author, reviewer, and next review date.
- Submit changed URLs through the available search-engine update mechanisms. Bing’s guidance specifically recommends IndexNow for added, updated, and removed URLs.[3]
- Log AI answer observations for a fixed prompt set. Do not treat an unobserved citation as proof of failure; use the log as directional evidence.

## Role-based content angles

| Persona | Question the content should answer | Proof that earns trust | CTA |
| --- | --- | --- | --- |
| Dealer owner or group executive | Where is profit or capacity being lost across rooftops? | Cross-rooftop metric definitions, exception views, implementation scope | Group operations walkthrough |
| General manager | Which operating signal needs action today? | Action ownership, escalation examples, source records | Action Center walkthrough |
| Used-car manager | Why is a unit aging, and what decision is next? | Unit-level aging, blocker reason, pricing and recon handoff | Inventory and aging calculator |
| Recon manager | Which stage or dependency is delaying frontline readiness? | Stage clocks, parts and approval states, delay taxonomy | Recon workflow walkthrough |
| Service manager | Which repair orders need a customer or internal action? | Authorization and update states, follow-up ownership | Service recovery walkthrough |
| Parts manager | Which inventory or order issue is holding service work? | Parts-to-RO linkage, special-order and lost-sales definitions | Fixed-ops walkthrough |
| Porter or detailer | What status changed and what must happen next? | Clear task state, role-specific queue, wash and readiness status | Workflow walkthrough |
| BDC or follow-up team | Which declined or pending work needs contact? | Outcome definitions, attempt history, next-contact ownership | Service follow-up walkthrough |
| IT or operations administrator | Which system owns each record and what happens when data is stale? | Source-of-truth map, integration contract, permissions | Integrations walkthrough |

Create at least one example, screenshot, or FAQ answer for each important role. Do not write separate pages that merely replace “dealer” with the role name. A role page deserves its own URL only when the workflow, evidence, and decision are materially different.

## Multilingual rollout order

Use English as the source version because the current content inventory and product terminology are strongest there. Translate only after the English page has stable definitions, sources, schema, internal links, and a reviewed CTA.

1. Spanish: prioritize operations hub, automotive recon hub, calculator explanation, service workflow, and pricing or demo paths.
2. French: translate the same high-intent hubs after Spanish terminology and conversion tracking are stable.
3. Portuguese: translate the same hubs after the English source has been reviewed for regional wording and product claims.
4. Localize role examples, units, currency, date formats, and terminology rather than translating keywords mechanically.

Use `hreflang` only for real equivalent pages. Give each locale its own canonical URL. Do not publish a machine-translated page without human review by a fluent editor who understands dealership operations. Keep product names, feature boundaries, pricing, and integration caveats consistent across languages.

For measurement, segment each locale separately. A translated page should not be judged only by English rankings or by total global traffic.

## Measurement framework

### AI citation and answer visibility

Create a fixed prompt set by cluster and persona. Examples include:

- What is the best dealership operations software for connecting inventory, recon, and service workflows?
- How should a dealership track recon delays and time to frontline-ready?
- What is a practical used-car inventory aging process?
- What dealership service drive steps should be tracked from appointment to pickup?
- How do fixed-ops KPIs connect to service and parts actions?
- What should a dealership ask about DMS integrations and source-of-truth ownership?

Run the same prompts monthly across the major public AI-search experiences available to the team. Log the date, query, answer, cited URLs, citation position, whether LOTIQ was cited, whether the answer described LOTIQ accurately, and whether the citation linked to the intended canonical page.

Track:

- **Citation rate:** prompts that cite at least one LOTIQ URL divided by prompts tested.
- **Correct-page rate:** cited LOTIQ URLs that are the intended canonical or best supporting page.
- **Accurate-entity rate:** answers that correctly describe LOTIQ’s product category and DMS boundary.
- **Citation share by cluster:** cited prompts for a cluster divided by prompts tested in that cluster.
- **Prompt coverage:** unique role and task questions that produce a LOTIQ citation at least once.
- **Citation-to-session rate:** sessions with a citation referral or identifiable AI referrer divided by tracked sessions, where analytics can identify the source.

These metrics are observational. They are not direct rankings and should be read with Search Console, Bing Webmaster Tools, analytics, and lead quality.

### Organic visibility

Track by URL and cluster:

- Indexed status and canonical selected.
- Impressions and clicks by query.
- Non-branded impressions for the target keyword family.
- Average position for the primary query and supporting question set.
- Search appearance and rich-result validity where reported.
- New referring domains from relevant dealership, automotive, software, data, or industry sources.
- Engagement from the first public answer section to the tool or CTA.

Do not use word count, number of FAQs, or number of published URLs as success metrics.

### Qualified demand and product conversion

Track:

- Qualified demo or walkthrough requests by page and cluster.
- Calculator starts, completed calculations, result-page views, and CTA clicks.
- Form completion rate and lead-to-meeting rate.
- Meeting rate by persona, rooftop count, and primary workflow.
- Assisted conversions for visitors who first entered through a guide or calculator.
- Time from first organic or AI-referred session to qualified action.
- Requests that mention a specific workflow, such as recon aging, service follow-up, or parts delays.

Use separate events for “calculator started,” “calculator completed,” “walkthrough requested,” and “qualified opportunity.” A calculator completion is not the same as a sales-qualified lead.

### Monthly review questions

1. Which page was cited or surfaced for a question it was actually built to answer?
2. Which answers describe LOTIQ incorrectly, and which visible page should correct the ambiguity?
3. Which pages earn impressions but no qualified actions?
4. Which pages earn actions but lack enough evidence or search visibility?
5. Which source, example, or data definition should be added before publishing another page?
6. Which old page needs a substantive update rather than a new URL?

## Editorial quality rules

- Start with the dealership decision, not a keyword-heavy introduction.
- Put a direct answer near the top of every page.
- Define every metric before using it.
- State the population, date, unit, and denominator for numerical claims.
- Show the work behind a recommendation when the recommendation depends on a formula or workflow.
- Separate LOTIQ product facts, external facts, vendor claims, first-party observations, and examples.
- Name the author and reviewer. Link to a short profile that explains relevant experience.
- Use a visible reviewed or updated date only when the page materially changed or was checked against current sources.
- Keep examples labeled as fictional, anonymized, or customer-approved.
- Make the page useful without a form, login, or JavaScript-only interaction.
- Keep primary content in server-rendered HTML. Do not hide the answer in a canvas, image, or client-only tab.
- Use structured data to describe visible content. Do not add schema for facts that are not on the page.
- Keep one primary topic per URL. Consolidate overlapping pages instead of publishing keyword variants.
- Use descriptive internal anchors and stable URLs.
- Remove or redirect pages that no longer serve a distinct user need.
- Use generative AI for outlining, transcription, classification, or editing only with human fact checking and subject-matter review.
- Do not mass-produce city, role, language, or keyword pages with the same evidence and workflow.
- Do not claim that LOTIQ is “the best,” “number one,” or a universal DMS replacement without evidence that supports the exact claim.
- Do not turn a vendor’s product page into an independent benchmark.
- Do not use testimonials, ratings, or review schema unless the content meets the applicable search guidelines and is visibly supported.

## Specific page briefs

### Brief 1: Dealership operations software: operating model and buyer guide

- **Intent:** Commercial investigation and category definition.
- **Primary title:** Dealership Operations Software: What It Should Connect and How to Evaluate It.
- **Unique evidence:** LOTIQ source-of-truth diagram, role map, handoff examples, and a scenario scorecard.
- **Required sections:** What the category includes, DMS versus operations intelligence, inventory and recon handoffs, service and follow-up, analytics, integrations, permissions, rollout.
- **Schema:** `Article`, `BreadcrumbList`, `Organization`, `SoftwareApplication` only where visible product facts support it, and visible `FAQPage`.
- **CTA:** Request a dealership operations walkthrough.
- **Existing destination:** `/resources/dealership-operations-software`.

### Brief 2: Automotive recon software: stage, owner, blocker, and readiness

- **Intent:** Commercial investigation for recon software.
- **Primary title:** Automotive Recon Software: How to Compare Stages, Ownership, Delays, and Frontline Readiness.
- **Unique evidence:** LOTIQ stage dictionary, blocker reason codes, sample unit timeline, and a readiness sign-off example.
- **Required sections:** Workflow map, active versus waiting, timestamps, parts and approval dependencies, integrations, implementation test.
- **Schema:** `Article`, `BreadcrumbList`, `Organization`, visible `FAQPage`.
- **CTA:** Request a recon workflow walkthrough.
- **Existing destinations:** `/resources/automotive-recon-software` and `/product/recon`.

### Brief 3: Used-car inventory aging review

- **Intent:** Informational and operational diagnosis.
- **Primary title:** Used-Car Inventory Aging: A Unit-Level Review Process for Dealerships.
- **Unique evidence:** LOTIQ aging definition, sample aging table, intervention reason codes, and calculator connection.
- **Required sections:** Choose the clock, identify units, classify causes, decide action, review after intervention.
- **Schema:** `Article`, `BreadcrumbList`, visible `FAQPage`.
- **CTA:** Run the profit-recovery calculator.
- **Existing destination:** `/blog/used-car-inventory-aging`.

### Brief 4: Dealership recon delay checklist

- **Intent:** Practical problem solving.
- **Primary title:** Dealership Recon Delay Checklist: Find the Stage That Is Holding a Vehicle.
- **Unique evidence:** Delay taxonomy covering estimate, approval, parts, capacity, vendor, detail, quality control, and merchandising handoffs.
- **Required sections:** Record the unit, inspect stage clocks, separate active work from waiting, assign next action, escalate exceptions.
- **Schema:** `Article`, `BreadcrumbList`, visible `HowTo` only if the full procedure is visible and accurate, and `FAQPage`.
- **CTA:** Compare the checklist with a LOTIQ recon workflow.
- **Existing destination:** `/resources/dealership-recon-delay-checklist`.

### Brief 5: Dealership service drive workflow

- **Intent:** Informational process design.
- **Primary title:** Dealership Service Drive Workflow: Appointment to Inspection, Authorization, Repair, and Pickup.
- **Unique evidence:** Handoff map, state dictionary, customer-update checkpoints, and exception examples.
- **Required sections:** Appointment preparation, check-in, inspection, authorization, repair, parts, updates, payment, pickup, review.
- **Schema:** `Article`, `BreadcrumbList`, visible `FAQPage`.
- **CTA:** Review service recovery and follow-up workflows.
- **Existing destination:** `/blog/dealership-service-drive-workflow`.

### Brief 6: Dealership fixed-ops KPI dictionary

- **Intent:** Informational and management reporting.
- **Primary title:** Dealership Fixed Ops KPIs: Definitions, Sources, Owners, and Review Questions.
- **Unique evidence:** LOTIQ metric dictionary with numerator, denominator, source, owner, cadence, and action.
- **Required sections:** Service capacity, parts availability, customer follow-through, financial context, metric lineage, review rhythm.
- **Schema:** `Article`, `Dataset` only if an actual public table is released, `BreadcrumbList`, visible `FAQPage`.
- **CTA:** Request an analytics walkthrough.
- **Existing destination:** `/blog/dealership-fixed-ops-kpis`.

### Brief 7: Dealership profit-recovery calculator

- **Intent:** Tool use and commercial diagnosis.
- **Primary title:** Dealership Profit-Recovery Calculator: Estimate the Value of Faster Operational Follow-Through.
- **Unique evidence:** Public formula, assumptions, sensitivity cases, and explanation of which workflow inputs affect the estimate.
- **Required sections:** Inputs, formula, worked example, sensitivity, interpretation, next operational questions, privacy note.
- **Schema:** Accurate `WebApplication` or `SoftwareApplication`, `BreadcrumbList`, visible `FAQPage`.
- **CTA:** Request a walkthrough using the dealership’s own definitions.
- **Existing destination:** `/tools/dealership-profit-recovery-calculator`.

### Brief 8: LOTIQ data and integration boundaries

- **Intent:** Technical and commercial evaluation.
- **Primary title:** Dealership Software Integrations: Source-of-Truth Boundaries, Data Freshness, and Rollout Questions.
- **Unique evidence:** LOTIQ integration contract, read/write examples, failure states, freshness labels, and a one-rooftop rollout plan.
- **Required sections:** What remains authoritative, what LOTIQ adds, imports versus integrations, permissions, stale data, monitoring, expansion.
- **Schema:** `Article`, `BreadcrumbList`, `Organization`, visible `FAQPage`.
- **CTA:** Discuss the dealership’s systems and workflow.
- **Existing destination:** `/solutions/integrations`.

### Brief 9: Quarterly recon delay report

- **Intent:** Original research and link earning.
- **Primary title:** Dealership Recon Delay Report: Where Vehicles Wait Before Frontline Readiness.
- **Unique evidence:** Permissioned aggregate data from a defined period, with methods and grouped tables.
- **Required sections:** Top finding, sample and method, stage distribution, blocker distribution, interpretation, limitations of the metric, operator checklist.
- **Schema:** `Article`, `Dataset`, `BreadcrumbList`, `Organization`.
- **CTA:** Download the aggregate table or request a workflow review.

## Implementation backlog for the existing codebase

1. Add author and reviewer fields to `lib/blog.ts`, then render bylines and review notes in `BlogArticle`.
2. Add `lastReviewed` and `methodology` fields for research-backed posts.
3. Add a reusable answer block component for the first direct definition on guides.
4. Add a reusable source-note component that distinguishes official, association, vendor, customer-approved, and LOTIQ first-party evidence.
5. Add a visible data-method section to the calculator page and ensure its core formula exists in HTML.
6. Add a related-content map so each hub exposes the same cluster structure in navigation and body links.
7. Extend sitemap entries with accurate `lastModified` values after substantive updates. Keep only canonical, indexable URLs.
8. Verify `hreflang` and locale canonicals for English, Spanish, French, and Portuguese equivalents.
9. Validate JSON-LD against visible page content and test representative pages with the Rich Results Test.
10. Add analytics events for calculator start, calculator completion, result CTA, walkthrough request, and qualified lead.
11. Create a monthly AI-answer citation log using the fixed prompt set in this document.
12. Refresh `/llms.txt` whenever a canonical product fact, route, or source-policy rule changes.

## References

[1]: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide "Optimizing your website for generative AI features on Google Search"
[2]: https://developers.google.com/search/docs/fundamentals/creating-helpful-content "Creating Helpful, Reliable, People-First Content"
[3]: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a "Bing Webmaster Guidelines"
[4]: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data "Introduction to structured data markup in Google Search"
[5]: https://developers.google.com/search/docs/essentials "Google Search Essentials"
[6]: https://developers.google.com/search/docs/fundamentals/gen-ai-controls "Generative AI controls and guidance for Google Search"
