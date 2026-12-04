import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
import SeoGuidePage from '../../../components/SeoGuidePage';

const title = 'Luxury and Exotic Dealership Operations';
const description = 'Connect inventory, recon, service follow-up, and accountable next actions for luxury and exotic dealerships without replacing existing systems.';

export const metadata: Metadata = {
  ...pageMetadata('Luxury and Exotic Dealership Operations Software', description, '/resources/luxury-exotic-dealership-operations', {
    type: 'article',
    title: 'Operations intelligence for luxury dealerships | LOTIQ',
    description,
  }),
  keywords: [
    'luxury dealership operations software',
    'exotic dealership operations',
    'dealership recon software',
    'dealership workflow',
    'dealer operations platform',
  ],
};

export default function LuxuryExoticDealershipOperationsPage() {
  return <SeoGuidePage
    eyebrow="LUXURY & EXOTIC DEALERSHIP OPERATIONS"
    title="A clearer operating picture for luxury and exotic dealerships."
    description="Connect inventory, recon, service follow-up, and accountable next actions in one operating view—without replacing the systems your team already uses."
    slug="luxury-exotic-dealership-operations"
    sections={[
      {
        title: 'Keep important handoffs visible',
        body: [
          'Premium vehicle operations involve coordinated work across acquisition, inspection, parts, repair, presentation, service follow-up, and customer handoffs. When the status is spread across separate reports, managers can lose sight of what is waiting and who owns the next step.',
          'LOTIQ connects operational signals to an accountable action, so dealership leaders can review the work behind a metric and decide what deserves attention next.',
        ],
        bullets: [
          'See inventory aging and work that is blocked by stage',
          'Review recon progress, parts delays, and ownership gaps',
          'Connect service follow-up and open opportunities to next actions',
          'Track overdue and unassigned work across departments',
        ],
      },
      {
        title: 'Coordinate inventory, recon, and service work',
        body: [
          'A unit can be waiting on an inspection, a part, repair, detail, photography, or a final handoff. Service teams face their own follow-up and recovery queues. LOTIQ brings those signals into a common operating view while linking recommendations to the underlying dealership records available through the configured data connection.',
          'Teams can use the Action Center to turn an exception into trackable work with an owner, priority, and due date. Data availability and workflow detail depend on the dealership setup and approved integrations.',
        ],
        bullets: [
          'Prioritize vehicles by stage, age, or blocker',
          'Make the next responsible owner visible',
          'Connect service opportunities to follow-up work',
          'Review trends across rooftops when the group data is connected',
        ],
      },
      {
        title: 'Work above the systems already in place',
        body: [
          'LOTIQ is designed as an operating-intelligence layer, not a rip-and-replace DMS. A dealership can start with a CSV or an available integration, then evaluate additional data connections as its operating needs become clearer.',
          'A focused walkthrough can be tailored to the dealership role and priority selected in the request form. No savings or performance outcome is assumed; the walkthrough is intended to assess fit with the dealership’s actual workflow.',
        ],
      },
      {
        title: 'Built for luxury and specialty dealership teams',
        body: [
          'The workflow model is relevant to teams representing Jaguar Land Rover, Audi, Porsche, Mercedes-Benz, and other luxury or exotic marques. LOTIQ is independent software and is not affiliated with or endorsed by these manufacturers.',
          'For multi-rooftop groups, a shared operating view can help leaders compare the work that is visible in their connected data while each location keeps its own responsibilities and processes.',
        ],
      },
    ]}
    faqs={[
      {
        question: 'Does LOTIQ replace a dealership DMS?',
        answer: 'No. LOTIQ is designed to add an operations-intelligence layer above existing dealership systems. Data connections and available detail depend on the dealership setup and plan.',
      },
      {
        question: 'Which dealership workflows can a walkthrough cover?',
        answer: 'A walkthrough can focus on inventory aging, recon stages and blockers, service follow-up, department handoffs, or accountable actions, depending on the dealership priority.',
      },
      {
        question: 'Can a dealer group review more than one rooftop?',
        answer: 'LOTIQ includes a multi-rooftop operating view for group plans. The locations and metrics available depend on the data connected for the group.',
      },
      {
        question: 'Is LOTIQ affiliated with Jaguar Land Rover, Audi, Porsche, or Mercedes-Benz?',
        answer: 'No. LOTIQ is independent software and is not affiliated with or endorsed by those manufacturers.',
      },
    ]}
    related={[
      { label: 'Dealership operations software', href: '/resources/dealership-operations-software' },
      { label: 'Automotive recon software', href: '/resources/automotive-recon-software' },
      { label: 'Inventory intelligence', href: '/product/inventory' },
      { label: 'View pricing', href: '/pricing/growth' },
    ]}
  />;
}
