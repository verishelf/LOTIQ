import type { Metadata } from 'next';
import SeoGuidePage from '../../../components/SeoGuidePage';
import { pageMetadata } from '../../../lib/seo';

const title = 'A Dealership Service Follow-Up Workflow That Closes the Loop';
const description = 'A practical workflow for assigning dealership service follow-ups, recording outcomes, and reviewing open opportunities without overstating recovered revenue.';
export const metadata: Metadata = pageMetadata(title, description, '/resources/dealership-service-follow-up-workflow', { type: 'article' });

export default function ServiceFollowUpWorkflowPage() {
  return <SeoGuidePage eyebrow="DEALERSHIP SERVICE FOLLOW-UP" title={title} description={description} slug="dealership-service-follow-up-workflow" sections={[
    { title: 'Start with a source record and a clear reason', body: ['A service follow-up should begin with a dealership record the team is allowed to use: for example, a declined recommendation, an unconfirmed appointment, or an open customer request. Keep the reason factual and include enough context for the next employee to understand why the follow-up exists.', 'Confirm the record is current and the customer can be contacted through an approved channel. Do not copy customer or vehicle details into a separate marketing worksheet.'] },
    { title: 'Assign one owner and a next date', body: ['Every open opportunity should have one accountable owner, a specific next action, and a due date. A shared queue can show who is responsible while making handoffs visible when a shift or department changes.', 'Prioritize using dealership-approved rules such as promised callback time, customer request, or age of the open item. Do not imply that an estimated service amount is revenue recovered.'] },
    { title: 'Record the contact outcome accurately', body: ['Separate “attempted,” “reached,” “appointment set,” “customer declined,” and “unable to contact.” Record the time, approved channel, and concise outcome so another teammate does not repeat the same outreach.', 'Respect opt-outs, do-not-contact instructions, dealership policy, and applicable communication rules. If a customer asks not to be contacted, follow the dealership’s suppression process and do not create a new route around it.'] },
    { title: 'Measure follow-through before claiming impact', body: ['Useful operational measures include open opportunities by age, time to first attempt, share with a named owner, and appointment outcomes. Define each measure, date range, denominator, and source before using it in a manager report.', 'Only count recovered revenue when the dealership’s approved system confirms the completed transaction and the attribution method is clear. Keep potential value, booked work, completed work, and collected revenue as separate states.'] },
    { title: 'Close the loop in a short weekly review', body: ['Review overdue items, contactability issues, appointment outcomes, and recurring process gaps. Give each process fix its own owner and due date. A weekly review should improve the handoff—not increase the number of messages customers receive.', 'Use a small sample of records to confirm that the work queue matches the approved source before scaling the process across departments or rooftops.'] },
  ]} faqs={[
    { question: 'What belongs in a dealership follow-up queue?', answer: 'A permitted source record, the reason for follow-up, priority, owner, due date, approved channel, attempt history, and accurately recorded outcome.' },
    { question: 'Can an estimate be reported as recovered revenue?', answer: 'No. Keep estimated opportunity, scheduled work, completed work, and revenue recognized by the dealership’s source system clearly distinct.' },
    { question: 'How does LOTIQ fit this workflow?', answer: 'LOTIQ’s service-recovery and action views are designed to help managers review open opportunities and ownership. Request a walkthrough to see the workflow with illustrative data.' },
  ]} related={[
    { label: 'Service recovery solution', href: '/solutions/service-recovery' },
    { label: 'Action Center overview', href: '/solutions/action-center' },
    { label: 'Request a tailored walkthrough', href: '/demo' },
  ]} />;
}
