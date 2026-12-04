type BlogSectionInput = { title: string; paragraphs: string[]; bullets?: string[] };
type BlogSource = { label: string; url: string };
type BlogRelated = { label: string; href: string };

type BlogDraft = {
  slug: string;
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
];

function sectionId(title: string, index: number): string {
  const readable = title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${index + 1}-${readable}`;
}

export const blogPosts: BlogPost[] = drafts.map(draft => ({
  ...draft,
  publishedAt: '2026-12-04',
  displayDate: 'December 4, 2026',
  sections: draft.sections.map((section, index) => ({ ...section, id: sectionId(section.title, index) })),
}));

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}
