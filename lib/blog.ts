type BlogSectionInput = { title: string; paragraphs: string[]; bullets?: string[] };
type BlogSource = { label: string; url: string };
type BlogRelated = { label: string; href: string };

type BlogDraft = {
  slug: string;
  publishedAt?: string;
  displayDate?: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  intro: string;
  keywords: string[];
  sections: BlogSectionInput[];
  sources: BlogSource[];
  related: BlogRelated[];
};

export type BlogPost = Omit<BlogDraft, 'sections'> & {
  publishedAt: string;
  displayDate: string;
  sections: (BlogSectionInput & { id: string })[];
};

const drafts: BlogDraft[] = [
  {
    slug: 'best-dealership-software',
    title: 'Best Dealership Software: A Practical Buyer’s Guide',
    seoTitle: 'Best Dealership Software: Buyer’s Guide',
    description: 'Learn how to evaluate dealership software by workflow, data ownership, integrations, permissions, implementation, and reporting needs.',
    excerpt: 'The best dealership software depends on the work you need to improve. Map dealership systems, clarify ownership, and evaluate fit before choosing tools.',
    intro: 'Searching for the best dealership software can lead to a long list of products, but a useful shortlist starts with your job-to-be-done. A dealership may need to protect core records, improve customer follow-up, manage inventory, coordinate service, move vehicles through reconditioning, or make operational signals easier to act on. Those needs do not always belong in one application. Start by mapping the work, systems, and decisions involved, then assess how each tool fits alongside the technology you already rely on.',
    keywords: ['best dealership software', 'dealership management software', 'automotive dealership software'],
    sections: [
      { title: 'Start with the job, not the product category', paragraphs: ['Dealership software is an umbrella term, not a single product type. A dealer management system (DMS) typically serves as a system of record for core dealership activity and transactions. A CRM organizes customer information and follow-up; inventory systems support vehicle listing and merchandising workflows; service or fixed-ops tools support repair-order and service-lane processes; and reconditioning tools coordinate work needed to prepare vehicles for sale.', 'An operations-intelligence layer has a different purpose: it can bring together signals from existing systems and connect them to operational visibility and accountable actions. Before evaluating products, identify the specific handoff, delay, or decision you want to improve. The best dealership software for one job may not be the right fit for another.'], bullets: ['Write down the user, task, decision, and intended handoff.', 'Separate a system that records a transaction from a tool that coordinates or interprets work.'] },
      { title: 'Map the systems and boundaries', paragraphs: ['Sketch where each important record is created, updated, and trusted. Decide which system owns customer, vehicle, repair-order, inventory, and task data, and where staff should make changes. This source-of-truth map can prevent duplicate entry and confusion when two tools appear to own the same field or process.', 'Then trace the signals needed for the workflow. A dashboard may show status, while the next action still belongs in a CRM, service platform, or recon workflow. Be explicit about whether a proposed tool reads data, writes it back, or simply links users to the system where work is managed.'], bullets: ['List systems of record and the data each is authoritative for.', 'Identify handoffs, duplicate fields, and any required write-back or user action.'] },
      { title: 'Evaluate fit with a practical checklist', paragraphs: ['Use the same scenarios to assess each candidate, involving the staff who do the work and the people accountable for outcomes. Ask vendors to explain how the proposed setup handles your actual process—not just a generic product tour. Validate what is included in your configuration and what would depend on other systems, permissions, or implementation work.'], bullets: ['Source-of-truth boundaries: Which system owns each record, and how are conflicts handled?', 'Integrations and data access: Which systems and fields are available in your setup? Is access read-only or can information be written back?', 'Workflow ownership: Where does a task start, who is accountable, and how is completion recorded?', 'Permissions: Can access and actions be limited appropriately by role or store?', 'Implementation: What data mapping, configuration, training, and ongoing administration are required?', 'Reporting: Can users see definitions, timing, exceptions, and the underlying source of a reported status?'] },
      { title: 'Plan implementation around real work', paragraphs: ['Choose a small set of representative workflows for evaluation: for example, a vehicle moving from acquisition through recon, or a service follow-up that depends on a customer record and a completed task. Walk through the current and proposed steps with the people involved. Note where information is entered, where decisions happen, and what happens when a record is missing or late.', 'Agree on responsibilities for data quality, access, training, and process changes before rollout. Ask how the vendor supports configuration and what your team must maintain. A tool that fits the workflow on paper can still create friction if ownership, definitions, or adoption expectations remain unclear.'] },
      { title: 'Where LOTIQ fits', paragraphs: ['LOTIQ is an operations-intelligence layer designed to connect signals from inventory, reconditioning, service and workflow processes with accountable actions above existing systems. It is not a DMS replacement. Available integrations depend on the dealership’s setup, so confirm the specific systems and data access relevant to your evaluation. The LOTIQ demo uses fictional data.', 'This guide is criteria-based and is not an independently scored vendor ranking. Use it to define requirements and compare fit for your own workflows; do not treat a category label or product tour as proof that a system is right for your dealership.'] },
    ],
    sources: [
      { label: 'vAuto — inventory lifecycle product overview', url: 'https://www.vauto.com/' },
      { label: 'Cox Automotive — vAuto brand overview', url: 'https://www.coxautoinc.com/brands/vauto/' },
    ],
    related: [
      { label: 'Dealership operations software overview', href: '/resources/dealership-operations-software' },
      { label: 'Compare inventory software', href: '/blog/best-dealership-inventory-software' },
    ],
  },
  {
    slug: 'best-dealership-inventory-software',
    title: 'Best Dealership Inventory Software: What to Compare',
    seoTitle: 'Best Dealership Inventory Software: What to Compare',
    description: 'A practical checklist for comparing inventory visibility, acquisition, pricing, merchandising, aging, and recon handoffs in dealership software.',
    excerpt: 'Compare dealership inventory tools by how reliably they connect unit-level information to decisions, action, and frontline readiness—not just by feature lists.',
    intro: 'The best dealership inventory software for your store is the system that makes each vehicle’s status and next decision clear to the people responsible for it. A polished dashboard is not enough if used and new units appear inconsistently, appraisals lose their source context, or a vehicle looks retail-ready in one screen while recon work remains open elsewhere. Evaluate the flow from acquisition through frontline readiness, including how information moves between existing systems.',
    keywords: ['best dealership inventory software', 'dealer inventory management software', 'automotive inventory management'],
    sections: [
      { title: 'Start with a trustworthy view of every unit', paragraphs: ['Test used and new inventory separately. Ask the vendor to trace a sample unit from its original record to the views used by buyers, managers, merchandising staff, and frontline teams. Confirm which system supplies each field, how often it refreshes, and how staff can see when a value is stale, missing, or disputed. A single count of vehicles is less useful than an explainable unit record.', 'For used vehicles, follow the appraisal and acquisition trail: source, valuation inputs, decision, and any later correction. For new vehicles, check how the tool represents incoming, on-ground, sold, and otherwise unavailable units, and whether the context needed for stocking or pricing is visible. vAuto’s public overview describes sourcing, appraisal, pricing, reconditioning, and merchandising across the inventory lifecycle. This is a description of vAuto’s own offering, not an independent comparison.'], bullets: ['Can staff open a unit and identify its source records and last refresh?', 'Can a manager see appraisal assumptions and the reason for an exception?'] },
      { title: 'Check market context and merchandising together', paragraphs: ['Pricing tools should show what context informs a recommendation and how a manager can review or override it. Ask for examples covering both new and used inventory, including relevant competitive or market signals where available. Verify that changes can be traced to a person, time, and reason. A price without its context or decision history can be difficult to assess later.', 'Then test whether merchandising status agrees with the vehicle record. Can staff distinguish missing photos, incomplete details, and a listing that is ready to publish? Look for workflow visibility and ownership rather than assuming that a software label guarantees accurate or effective advertising.'] },
      { title: 'Follow aging into recon and frontline readiness', paragraphs: ['Aging is most useful when it prompts a specific next action. Check whether teams can identify units crossing store-defined age thresholds, understand why they are stalled, and route an alert to the right role. Ask how the system handles exceptions such as a missing title, parts delay, approval hold, or an incorrect status. See whether aging reports can be filtered by location, team, or inventory type without obscuring the underlying units.', 'Trace one vehicle with open recon dependencies. Confirm that the people deciding whether to acquire, price, merchandise, or move it can see the relevant work and its owner. The goal is a dependable handoff into frontline readiness—not a second, conflicting record of recon work.'] },
      { title: 'Use a practical, role-based demo checklist', paragraphs: ['Bring representative scenarios and ask each role to complete its real task, rather than accepting a guided tour of ideal records. Request a walk-through of the exceptions as well as the happy path. Record what is native, what depends on configuration, and what requires another system or manual step.', 'Use this checklist during the demo:'], bullets: ['Open sample units and inspect source records, field ownership, history, and freshness timestamps.', 'Have an appraiser and inventory manager complete their separate acquisition or review workflows; test edits, approvals, and exceptions.', 'Review pricing context and a merchandising record, including what is incomplete and who must act.', 'Trigger an aging alert and follow a recon dependency through its owner, status, and frontline-ready decision.', 'Request reports at unit level; check filters, definitions, and whether totals reconcile to source records.', 'Ask which integrations and data exports are available for your setup, what they include, and how failures or delayed updates appear.'] },
      { title: 'Match the tool to your operating model', paragraphs: ['Compare products against these workflows, not a universal feature checklist or a claim of one best choice for every dealership. LOTIQ is an operations-intelligence layer that includes inventory signals and connects them to recon, service/workflow, and accountable actions above existing systems. It is not an inventory DMS or a replacement for dealership systems. Available integrations depend on setup, so confirm the specific sources, fields, and handoffs relevant to your store. LOTIQ’s demo uses fictional data.', 'This guide is a buying framework, not an independent product test or a universal top ranking. Use your own unit examples, roles, and reporting needs to decide whether a product supports the decisions and handoffs your dealership needs.'] },
    ],
    sources: [{ label: 'vAuto — inventory lifecycle product overview', url: 'https://www.vauto.com/' }],
    related: [
      { label: 'Compare recon workflow software', href: '/blog/best-auto-recon-software' },
      { label: 'LOTIQ inventory intelligence', href: '/product/inventory' },
    ],
  },
  {
    slug: 'best-auto-recon-software',
    title: 'Best Auto Recon Software: A Dealership Buyer’s Guide',
    seoTitle: 'Best Auto Recon Software: Buyer’s Guide',
    description: 'A practical framework for choosing dealership recon software to track stages, ownership, delays, integrations and frontline readiness.',
    excerpt: 'The right recon software makes each vehicle’s next step, owner and delay visible. Compare workflows, timestamps, metrics, integrations and adoption—not vendor rankings.',
    intro: 'Searching for the best auto recon software—or best automotive reconditioning software—is really a search for fewer blind handoffs. A useful system helps a dealership see where each vehicle is, what must happen next, who owns it and whether it is moving or waiting. This article is a selection framework, not a tested ranking: fit depends on your process, existing systems and rollout needs.',
    keywords: ['best auto recon software', 'automotive reconditioning software', 'dealership recon workflow software'],
    sections: [
      { title: 'Start with your real recon path', paragraphs: ['Map how your dealership moves a vehicle from intake to frontline-ready before comparing tools. Intake, inspection, estimate, approval, parts, repair, detail, photos and frontline-ready are useful examples, not a universal standard. Your body-shop, vendor, quality-control or merchandising steps may differ, and some work may happen in parallel.', 'Look for configurable stages, substeps and approval points that reflect the operation you want to manage. Ask whether the workflow can show prerequisites and the next handoff clearly, including when a vehicle leaves the store for outside work. Avoid forcing teams into a template simply because it is the vendor’s default.'] },
      { title: 'Make ownership and waiting visible', paragraphs: ['At each step, staff should be able to tell who owns the next action and when it is due. A stage with a named person or team, an expected completion time and a clear overdue signal is more actionable than a generic status such as “in recon.” Check that responsibility can transfer cleanly when a task is completed, reassigned or sent for approval.', 'Also distinguish active work from waiting. A car being repaired is not the same as one waiting for an estimate, an approval, parts, a vendor or a detail slot. Ask the vendor to demonstrate how the interface exposes those states and how managers can spot work that has stopped moving, rather than relying on staff to infer the reason from a broad status label.'] },
      { title: 'Check timestamps and useful metrics', paragraphs: ['Stage timestamps and a durable history help teams reconstruct when a vehicle entered a step, when it advanced and where delay accumulated. Confirm which events are recorded automatically and which depend on a user update; ask how corrections or missed updates appear in the audit trail. Location-aware tools may offer a different approach: MDD describes tracking vehicle location and status with stage timestamps on its Recon Workflow page. This is a vendor description, not independent comparative evidence.', 'Prioritize metrics that lead to action: time by stage, time waiting for approval or parts, overdue units, handoff delays and total time to frontline-ready. Clarify how the system defines each clock and whether a metric can be filtered by store, vehicle, work type or vendor. VINCUE describes dealer-defined stages with ownership, expected times and workflow visibility on its Recon Workflow page. These are vendor descriptions, not independent comparative evidence; they do not establish a tested ranking.'] },
      { title: 'Scope integrations and implementation', paragraphs: ['Ask which data the tool reads from and writes to your DMS, inventory, service, parts, photo or vendor systems—and whether updates are live, scheduled or manual. Determine which system remains authoritative for each record, what happens when a connection fails, and whether setup, permissions or partner work are required. Integration coverage varies by configuration; do not assume a logo on a partner list means your exact workflow is connected.', 'Evaluate day-to-day adoption with the people who will use it. Have service, sales, used-car and recon staff walk through a realistic vehicle handoff on the devices they use. Check training effort, required data entry, notification noise, role-based views and the process for correcting a mistaken status. A tool that fits the work is more useful than a feature list teams will not maintain.'] },
      { title: 'Choose for operational fit, not a headline', paragraphs: ['Use a short pilot or scenario-based demo to test exceptions: a repair estimate revised after inspection, delayed parts, an outside vendor and a completed vehicle waiting for photos. Compare how each option handles ownership, waiting time, history and stage-level reporting against your written requirements. Ask vendors to separate what is included from what depends on configuration or integration.', 'LOTIQ is positioned as an operations-intelligence layer that connects recon signals with inventory, service and workflow actions above existing systems; it is not a standalone DMS replacement. Integrations depend on setup, so confirm scope for your environment. Any LOTIQ demo data is fictional. Choose the approach that makes your specific bottlenecks and next actions clearer, and verify those claims in your own workflow before committing.'] },
    ],
    sources: [
      { label: 'MDD — Recon Workflow', url: 'https://mdd.io/mdd-recon-workflow/' },
      { label: 'VINCUE — How to reduce reconditioning time with a recon workflow', url: 'https://vincue.com/resources/strategy/how-to-reduce-reconditioning-time-at-your-dealership-vincue-recon-workflow/' },
    ],
    related: [
      { label: 'Automotive recon software overview', href: '/resources/automotive-recon-software' },
      { label: 'Compare dealership inventory software', href: '/blog/best-dealership-inventory-software' },
    ],
  },
  {
    slug: 'dealership-fixed-ops-kpis',
    publishedAt: '2026-12-07',
    displayDate: 'December 7, 2026',
    title: 'Dealership Fixed Ops KPIs: A Practical Guide to Better Decisions',
    seoTitle: 'Dealership Fixed Ops KPIs: Metrics to Track',
    description: 'Learn which dealership fixed operations KPIs to define, how to review service and parts performance, and how to turn metrics into accountable action.',
    excerpt: 'Build a practical fixed-ops scorecard around service capacity, parts availability, customer follow-through, and clear metric definitions—not borrowed benchmarks.',
    intro: 'Dealership fixed operations KPIs are useful when they answer a specific operating question. A monthly gross figure may describe the result, but it will not by itself show whether work is waiting for an estimate, a technician, a part, or a customer decision. Build a small scorecard that links service and parts performance to the work behind it, and make every measure traceable to a source, owner, and review cadence.',
    keywords: ['dealership fixed ops KPIs', 'fixed operations metrics', 'service department KPIs', 'parts department metrics'],
    sections: [
      { title: 'Start with a decision, not a dashboard', paragraphs: ['Choose a business question before selecting a metric. If the concern is capacity, look at sold hours and how available technician time is being used. If the concern is parts availability, examine fill, special orders, lost sales, and inventory aging using definitions your team agrees on. If the concern is customer follow-through, review open recommendations and the outcome of approved outreach.', 'NADA’s fixed-operations training describes analyzing service and parts performance with financial statements and DMS reports. Its topics include hours sold, gross retention, technician proficiency, work mix, parts turns, lost sales, obsolescence, and customer communication. Use those as prompts for your own analysis, not as a universal scorecard or target.'] },
      { title: 'Separate service capacity and work mix', paragraphs: ['A service scorecard can combine financial measures with workflow indicators. Depending on your operation, that may include labor hours sold, effective labor rate, technician proficiency or productivity, repair-order mix, and time spent waiting for approval or a required part. These measures describe different things; do not treat one as a substitute for another.', 'Write down the exact numerator, denominator, exclusions, and date range for each KPI. For example, define what counts as available technician hours and which repair orders belong in a work-mix comparison. Compare like with like across stores and periods, and investigate changes in underlying records before attributing them to a staffing or process decision.'] },
      { title: 'Connect parts measures to repair-order flow', paragraphs: ['Parts metrics should help explain whether service work can proceed and whether stock is supporting demand. Review parts sales and gross alongside turns, special orders, emergency purchases, lost sales, and obsolete inventory. A high-level total can conceal a specific availability problem, while a rising inventory balance does not tell you which items are slow-moving or needed for current work.', 'Pair a parts measure with a service workflow signal. If repair orders wait on parts, check the affected orders, order status, supplier timing, and the person responsible for updating the customer or rescheduling work. This connects the report to an operational next step instead of making the parts team accountable for a number without context.'] },
      { title: 'Add customer and follow-through indicators', paragraphs: ['Revenue and productivity measures are incomplete if the team cannot see whether customers received clear information or whether promised follow-up happened. Consider tracking time to first update, work awaiting customer authorization, callbacks due, appointment outcomes, and pickup readiness. Keep potential work, scheduled work, completed work, and collected revenue distinct in reports.', 'Cox Automotive’s 2025 Service Industry Study reported that nearly 45% of surveyed vehicle owners were dissatisfied with their dealership service experience, primarily citing unexpected costs and poor communication. The study surveyed 1,974 owners who had serviced a car in the prior 12 months, between April and May 2025. Treat this as customer-experience context, not proof that any single KPI or workflow will change retention.'] },
      { title: 'Set definitions, owners, and a review rhythm', paragraphs: ['Give each KPI a named owner, a data source, a definition, and a review schedule. Managers should be able to open a sample record behind the reported total, understand when it last changed, and see what action is due. When source systems define the same field differently, document the chosen definition before comparing rooftops.', 'Start with a short weekly review of exceptions and one monthly trend review. Ask what changed, which source records explain the change, and who will test the next process adjustment. Change a measure only when its definition or purpose changes, and preserve the old definition when comparing historical periods. A dashboard is a view into the work, not a replacement for a clear operating decision.'] },
    ],
    sources: [
      { label: 'NADA — Fixed Operations tailored training', url: 'https://www.nada.org/nada/education-consulting/tailored-training/fixed-operations' },
      { label: 'Cox Automotive — 2025 dealership service-visit study', url: 'https://www.coxautoinc.com/insights/new-cox-automotive-study-finds-dealerships-have-lost-12-of-service-visits-to-competition-since-2018/' },
    ],
    related: [
      { label: 'Dealership service follow-up workflow', href: '/resources/dealership-service-follow-up-workflow' },
      { label: 'Service drive workflow: appointment to pickup', href: '/blog/dealership-service-drive-workflow' },
      { label: 'LOTIQ analytics', href: '/solutions/analytics' },
    ],
  },
  {
    slug: 'dealership-service-drive-workflow',
    publishedAt: '2026-12-07',
    displayDate: 'December 7, 2026',
    title: 'Dealership Service Drive Workflow: From Appointment to Pickup',
    seoTitle: 'Dealership Service Drive Workflow: A Practical Guide',
    description: 'Map a dealership service drive workflow from scheduling and check-in through inspection, authorization, repair, payment, and pickup.',
    excerpt: 'A service-drive workflow guide for dealership teams: make each handoff, customer update, authorization, and pickup step visible from appointment to closeout.',
    intro: 'A dealership service drive workflow is the chain of handoffs that moves a customer and vehicle from an appointment to a completed repair and pickup. The steps differ by store, but the operating questions are consistent: who owns the next action, what information does the customer need, and how will the team know the work is ready to move forward? Map the real process before adding reminders or another status screen.',
    keywords: ['dealership service drive workflow', 'service lane process', 'dealership service department workflow', 'service drive management'],
    sections: [
      { title: 'Prepare before the appointment', paragraphs: ['Start with the appointment record and the customer’s stated concern. Confirm the date, promised service, contact preference, transportation need, and any known parts or technician constraint. Route the appointment to the right team and make unassigned or incomplete records visible before the vehicle arrives.', 'Use one source of truth for the appointment and repair order. If staff must copy information between tools, identify which record is authoritative and how a change is carried forward. The goal is to arrive ready for check-in, not to create parallel customer records that can drift apart.'] },
      { title: 'Make check-in a clear handoff', paragraphs: ['At arrival, confirm the requested work and capture new concerns in the dealership’s approved system. Set expectations for inspection, authorization, and the next update. Give the repair order a clear owner or queue so a vehicle does not become invisible between the drive and the shop.', 'Separate the customer’s requested work from technician findings and additional recommendations. That distinction helps advisors explain what was requested, what was inspected, and what still requires a decision. Follow the dealership’s procedures for documenting consent, estimates, and changes to authorized work.'] },
      { title: 'Track inspection, estimate, and authorization', paragraphs: ['After inspection, record findings and the estimate in the appropriate system, then track whether the customer has received and responded to it. A repair order awaiting authorization is in a different state from one awaiting parts or technician time. Show the next owner and next contact time so an unresolved decision is not buried in a general “in progress” status.', 'Cox Automotive’s 2025 Service Industry Study said unexpected costs and poor communication were leading sources of dissatisfaction in dealership service experiences. That is a reason to make estimates and updates understandable and timely; it does not establish that a specific script, tool, or metric will improve satisfaction.'] },
      { title: 'Coordinate repair, status updates, and exceptions', paragraphs: ['Once work is authorized, make the assigned technician or team, required parts, and expected next update visible to the people coordinating the repair. If a part is delayed, a scope changes, or the promised completion time moves, route the exception to an owner and update the customer through an approved channel.', 'Avoid noisy notifications that simply repeat a status. A useful alert tells the recipient what changed and what decision or action is needed. Keep a concise history of key handoffs, approvals, and customer updates so a teammate can take over without restarting the conversation.'] },
      { title: 'Close the loop at payment and pickup', paragraphs: ['Before contacting the customer for pickup, verify the work is complete, the repair order reflects the final status, and the vehicle is ready under the dealership’s process. Assign responsibility for any payment or pickup dependency, and make promised pickup arrangements visible. After delivery, record the closeout accurately and set any permitted follow-up with a clear reason and owner.', 'Review a sample of closed repair orders to find the points where vehicles or customer updates wait longest. Track the age of work in each locally defined stage, time to first update, work awaiting authorization, and pickup readiness. Define the clock and exclusions before comparing teams or rooftops. For a dedicated follow-up process, see LOTIQ’s dealership service follow-up workflow guide.'] },
    ],
    sources: [
      { label: 'Cox Automotive — 2025 dealership service-visit study', url: 'https://www.coxautoinc.com/insights/new-cox-automotive-study-finds-dealerships-have-lost-12-of-service-visits-to-competition-since-2018/' },
      { label: 'NADA — Fixed Operations tailored training', url: 'https://www.nada.org/nada/education-consulting/tailored-training/fixed-operations' },
    ],
    related: [
      { label: 'Dealership fixed operations KPIs', href: '/blog/dealership-fixed-ops-kpis' },
      { label: 'Dealership service follow-up workflow', href: '/resources/dealership-service-follow-up-workflow' },
      { label: 'Service recovery solution', href: '/solutions/service-recovery' },
    ],
  },
  {
    slug: 'used-car-reconditioning-checklist',
    publishedAt: '2026-12-07',
    displayDate: 'December 7, 2026',
    title: 'Used Car Reconditioning Checklist: Intake to Frontline-Ready',
    seoTitle: 'Used Car Reconditioning Checklist for Dealerships',
    description: 'A dealership used-car reconditioning checklist for intake, inspection, estimates, approval, parts, repairs, quality control, and merchandising handoffs.',
    excerpt: 'A practical used-car recon checklist for capturing the next step, owner, dependency, and ready-to-retail decision at each stage.',
    intro: 'A used-car reconditioning checklist works best when it describes your store’s actual handoffs instead of imposing a universal sequence. Some work can run in parallel; other work depends on an inspection, approval, part, or outside vendor. Capture the status and next decision for each vehicle so managers can tell the difference between active work and a unit that is simply waiting.',
    keywords: ['used car reconditioning checklist', 'dealership recon process', 'used vehicle reconditioning workflow', 'frontline ready checklist'],
    sections: [
      { title: 'At intake, establish the vehicle and the plan', paragraphs: ['Create or verify the vehicle record in the dealership’s system of record. Capture the source, arrival or acquisition details, location, key condition notes, and the person or team responsible for the first inspection. Confirm that the stock or vehicle identifiers match across the records teams will use.', 'Set the intended next decision early: inspect and estimate, route to an outside vendor, hold for documentation, or move through another store-defined path. The intake checklist should flag missing information and make it clear who resolves it before work is scheduled.'] },
      { title: 'Inspect and document condition', paragraphs: ['Use a consistent inspection template suited to the dealership’s policies and the vehicle. Record findings, photos or supporting documents where appropriate, safety concerns, and recommended work in the approved system. Separate observed facts from estimates and decisions so later teams can understand what was found and why work was proposed.', 'A complete inspection should lead to a reviewable work plan. Identify items that need estimates, authorization, parts, specialist or vendor work, or a further decision about the vehicle. Do not treat an inspection status alone as approval to perform every recommended repair.'] },
      { title: 'Estimate, approve, and sequence work', paragraphs: ['For each work item, record the estimate, decision-maker, approval status, and any store-defined limit or exception. Set a clear owner for decisions that are not automatic. Keep approved work separate from work still awaiting review, and document changes when new findings alter the scope.', 'Sequence jobs around actual prerequisites and capacity. Some mechanical, cosmetic, parts, and vendor tasks may happen in parallel; others require a specific order. Make dependencies visible to the teams involved and use the dealership’s policy for safety, spending, and quality decisions. Avoid adopting someone else’s turnaround target as a universal benchmark.'] },
      { title: 'Track parts, repair, detail, and outside work', paragraphs: ['For each active task, capture its owner, current status, start or update time, expected next step, and any blocker that matters to the next handoff. Distinguish work being performed from units waiting for a quote, approval, parts, vendor, or shop capacity. When work leaves the dealership, record where the vehicle is and who is responsible for the follow-up.', 'Cox Automotive’s used-vehicle reconditioning guidance emphasizes process ownership and timely estimates and approvals. The article is dated 2016 and reflects vendor-authored industry guidance, so use it as a process prompt rather than a current performance benchmark. Define targets from your own workflow and capacity.'] },
      { title: 'Verify frontline readiness before merchandising', paragraphs: ['Before a vehicle is marked frontline-ready, use a named quality-control step to verify required work is complete and the record is accurate. Confirm store-defined safety and quality checks, final location, photo or merchandising requirements, and that any remaining hold is visible. Make the person who clears the final readiness state accountable for that decision.', 'Review the time spent in each locally defined stage, the number of units waiting by reason, approval delays, reopened work, and time from completion to merchandising. Define start and stop events consistently. A total turnaround number can hide the exact handoff that needs attention, while a stage-level view can point to the owner and dependency to investigate.'] },
      { title: 'Use the checklist as a live workflow', paragraphs: ['Assign each stage a responsible role, an expected next action, and an escalation path for overdue or blocked work. Review a small sample of vehicle records with recon, service, parts, used-car, and merchandising staff to check whether the workflow matches what people actually do. Update the checklist when the process changes and communicate which system remains authoritative for each field.', 'LOTIQ is an operations-intelligence layer that connects signals from inventory, recon, service, and workflow processes above existing systems. It is not a DMS replacement. Available data connections depend on setup, so confirm the records and handoffs relevant to your dealership.'] },
    ],
    sources: [
      { label: 'Cox Automotive — Five pointers to improve used-vehicle reconditioning', url: 'https://www.coxautoinc.com/insights/five-pointers-to-improve-your-used-vehicle-reconditioning-process/' },
      { label: 'LOTIQ — Automotive recon software overview', url: 'https://www.lotiq.shop/resources/automotive-recon-software' },
    ],
    related: [
      { label: 'Dealership recon delay checklist', href: '/resources/dealership-recon-delay-checklist' },
      { label: 'Compare auto recon software', href: '/blog/best-auto-recon-software' },
    ],
  },
];

function sectionId(title: string, index: number): string {
  const readable = title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${index + 1}-${readable}`;
}

export const blogPosts: BlogPost[] = drafts.map(draft => ({
  ...draft,
  publishedAt: draft.publishedAt ?? '2026-12-04',
  displayDate: draft.displayDate ?? 'December 4, 2026',
  sections: draft.sections.map((section, index) => ({ ...section, id: sectionId(section.title, index) })),
}));

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}
