import type { Metadata } from 'next';
import SeoGuidePage from '../../../components/SeoGuidePage';
import { pageMetadata } from '../../../lib/seo';

const title = 'A Dealership Recon Delay Checklist: Find the Bottleneck, Not a Scapegoat';
const description = 'A practical dealership recon checklist for tracking stage time, parts delays, ownership, and frontline readiness without chasing scattered spreadsheets.';
export const metadata: Metadata = pageMetadata(title, description, '/resources/dealership-recon-delay-checklist', { type: 'article' });

export default function ReconDelayChecklistPage() {
  return <SeoGuidePage eyebrow="DEALERSHIP RECON CHECKLIST" title={title} description={description} slug="dealership-recon-delay-checklist" sections={[
    { title: 'Separate work time from waiting time', body: ['A single “days in recon” number says how long a unit has been in the process, but it does not explain why. Distinguish active work from queued or blocked time. A vehicle waiting for an inspection, a backordered part, a repair bay, detail, or photos needs a different next step.', 'Use the same stage names across inventory, service, and recon teams. Define when a stage starts and ends, and record a blocker reason when the unit cannot move. Consistent definitions make reviews useful even when systems or rooftops differ.'], bullets: ['Inspection not started or not complete', 'Parts identified, ordered, received, or still pending', 'Repair ready, in progress, or waiting for quality check', 'Detail, photography, pricing, or frontline readiness'] },
    { title: 'Capture a small, dependable set of timestamps', body: ['Start with acquisition or intake, inspection complete, parts ordered and received, repair complete, detail complete, photography complete, and frontline-ready. Record the event time from the operating source when possible; avoid asking a team to maintain a second tracker if the same fact already exists elsewhere.', 'If timestamps are missing, write down the data owner and a simple daily capture habit before trying to compare departments. A measure built from inconsistent start and end points can create false urgency.'] },
    { title: 'Turn exceptions into owned next steps', body: ['Review blocked units with the person who can remove the blocker. Each follow-up should include the unit or stock reference, the current stage, the blocker, one accountable owner, a due date, and a short note about the next action.', 'Use a short daily exception review for work that is stuck or at risk, then reserve a weekly review for recurring causes such as parts availability, inspection queues, or handoff gaps. Do not turn the review into a readout of every vehicle that is moving normally.'] },
    { title: 'Use measures that answer a decision', body: ['Track elapsed time from intake to frontline-ready, time spent in each stage, the age of the current blocker, and the number of units with a named owner and next action. Show the count and the underlying unit records together so a manager can validate what sits behind a summary.', 'When a process is stable enough to compare, define whether you use a median, a percentile, or a simple average; state the date range and any excluded cases. Do not compare stores or teams unless their stage definitions and data completeness are alike.'] },
    { title: 'A five-minute recon huddle', body: ['Ask three questions: Which units are blocked? What specific event or decision will unblock each one? Who owns it, and by when? Close the loop on the prior day’s commitments before creating new ones.', 'The aim is clarity and follow-through, not blame. If the same blocker returns, assign a separate process-improvement action instead of repeatedly expediting individual units.'] },
  ]} faqs={[
    { question: 'What should a recon delay tracker include?', answer: 'At minimum: a unit identifier, current stage, entry time, blocker reason, accountable owner, next action, due date, and a record of when the unit reaches frontline-ready.' },
    { question: 'Should every vehicle receive an escalation?', answer: 'No. Agree on practical exception rules for your dealership and use escalations for blocked, aging, or otherwise at-risk work—not as a substitute for the normal process.' },
    { question: 'How can LOTIQ help?', answer: 'LOTIQ’s recon and action workflows are designed to make stage visibility and accountable follow-up easier to review. Request a walkthrough to assess fit against your process.' },
  ]} related={[
    { label: 'Automotive recon software overview', href: '/resources/automotive-recon-software' },
    { label: 'Dealership operations software', href: '/resources/dealership-operations-software' },
    { label: 'Request a tailored walkthrough', href: '/demo' },
  ]} />;
}
