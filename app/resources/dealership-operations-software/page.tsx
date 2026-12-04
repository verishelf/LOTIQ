import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
import SeoGuidePage from '../../../components/SeoGuidePage';

export const metadata: Metadata = pageMetadata(
  'Dealership Operations Software | Automotive Operations Platform | LOTIQ',
  'Dealership operations software that connects inventory, recon, service drive, workflow, and manager accountability in one operating picture.',
  '/resources/dealership-operations-software',
  {
    type: 'article',
    title: 'A clearer operating picture for dealership teams | LOTIQ',
    description: 'See how dealership operations software connects inventory, recon, service drive, and accountable actions without replacing the systems your team already uses.',
    spanishPath: '/es/recursos/software-operaciones-concesionarios',
  },
);

export default function DealershipOperationsSoftwarePage() {
  return <SeoGuidePage
    eyebrow="DEALERSHIP OPERATIONS SOFTWARE"
    title="Dealership operations software that turns daily noise into the next best action."
    description="LOTIQ gives dealership owners, general managers, and fixed-operations leaders one live view of aging inventory, recon delays, service workflow, open opportunities, and accountable work."
    slug="dealership-operations-software"
    sections={[
      {
        title: 'What dealership operations software should do',
        body: [
          'Dealership operations software should connect the work that happens between departments. Inventory managers care about aging and market position. Recon teams care about parts, repair, inspection, and readiness. Service leaders care about appointments, approvals, wash status, payments, and pickup. A useful operating platform puts those signals in context instead of making leaders reconcile separate spreadsheets.',
          'The goal is not to replace every system at the dealership. The goal is to create a dependable operating picture above the systems already in use, then turn exceptions into assigned actions with a clear owner and deadline.',
        ],
        bullets: [
          'Show the records behind an operational risk',
          'Make blocked work visible by department',
          'Assign the next action to a real owner',
          'Measure progress from intake to completion',
          'Keep private dealership data protected by workspace access',
        ],
      },
      {
        title: 'The dealership bottlenecks worth tracking',
        body: [
          'The highest-value workflow signals are usually not hidden in a single report. They appear at handoffs: a vehicle waiting for parts, an inspection that has not started, a customer approval that has gone quiet, or a vehicle marked ready while payment is still pending. Tracking these moments helps managers intervene before they become lost time or lost revenue.',
        ],
        bullets: [
          'Inventory units aging beyond the dealership target',
          'Recon vehicles waiting on parts or repair',
          'Unassigned service appointments',
          'Wash work that has not started or finished',
          'Declined or pending service opportunities',
          'Vehicles ready for pickup with balance or notification risk',
          'Actions that are overdue or have no owner',
        ],
      },
      {
        title: 'How an operating command center works',
        body: [
          'A command center starts with a small set of live metrics, not a wall of charts. LOTIQ surfaces today’s appointments, active workflow vehicles, wash queue, open opportunity value, overdue actions, and unassigned work. Each signal links back to the underlying record so the manager can act instead of merely observe.',
          'Teams can then use role-specific views. Porters and detailers focus on the Service Drive and wash queue. Advisors focus on inspection and approval follow-up. Managers see cross-department bottlenecks, workload, and daily reporting.',
        ],
        bullets: [
          'Start the day with attention-required alerts',
          'Open the source record from every KPI',
          'Use live status updates instead of end-of-day reconciliation',
          'Review pickup and payment risk before close',
          'Use analytics to identify recurring bottlenecks',
        ],
      },
      {
        title: 'LOTIQ dealership operations workflows',
        body: [
          'LOTIQ combines inventory intelligence, recon workflow, Action Center accountability, Service Drive coordination, pickup visibility, and live analytics. The result is a practical operating layer for dealerships that want clearer accountability without a rip-and-replace project.',
          'The platform is designed to grow from one rooftop to a group operating model. Start with connected records and repeatable workflows, then add approved integrations and deeper reporting as the dealership is ready.',
        ],
      },
      {
        title: 'What to look for when comparing platforms',
        body: [
          'When comparing dealership operations platforms, ask whether the product is connected to real dealership records, whether users can update work in the workflow, and whether managers can see the reason behind a recommendation. A polished dashboard is not enough if the team still has to maintain a separate tracker to know what is late.',
        ],
        bullets: [
          'Does the product support dealership-specific roles and handoffs?',
          'Can the team update status from the same workflow view?',
          'Are alerts tied to source records and owners?',
          'Can the platform start with one rooftop?',
          'Are integrations and data permissions clearly defined?',
        ],
      },
    ]}
    faqs={[
      {
        question: 'What is dealership operations software?',
        answer: 'Dealership operations software connects operational records and workflows across inventory, recon, service, actions, and management reporting so teams can see bottlenecks and act on them.',
      },
      {
        question: 'Does LOTIQ replace a dealership DMS?',
        answer: 'LOTIQ is designed as an intelligence and accountability layer above existing systems. The available data connections and integrations depend on the dealership setup and plan.',
      },
      {
        question: 'Who uses dealership operations software?',
        answer: 'Owners, general managers, service managers, advisors, technicians, porters, detailers, inventory managers, and recon teams can use role-appropriate views of the same operating picture.',
      },
      {
        question: 'How does LOTIQ help dealership managers?',
        answer: 'LOTIQ highlights aging inventory, blocked workflow, unassigned work, wash and pickup risk, open service opportunities, and overdue actions so managers can prioritize the next move.',
      },
    ]}
    related={[
      { label: 'Luxury and exotic dealership operations', href: '/resources/luxury-exotic-dealership-operations' },
      { label: 'Inventory intelligence', href: '/product/inventory' },
      { label: 'Automotive recon software', href: '/resources/automotive-recon-software' },
      { label: 'Service drive workflow', href: '/solutions/analytics' },
      { label: 'View pricing', href: '/pricing/growth' },
    ]}
  />;
}
