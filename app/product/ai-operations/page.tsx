import type { Metadata } from 'next';
import MarketingPage from '../../../components/MarketingPage';
import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'AI Operations Manager for Dealerships | LOTIQ',
  'Turn dealership data into evidence-backed priorities, accountable actions, and faster operating decisions.',
  '/product/ai-operations',
);

export default function Page() {
  return <MarketingPage
    eyebrow="PRODUCT · AI OPERATIONS"
    title="AI that explains the next best move."
    description="Ask what is costing the dealership time or money and get a grounded answer with supporting records, confidence, and an action your team can own."
    type="sparkles"
    label="AI Operations Manager"
    proof="Tacoma parts delay · $2,910 estimated impact"
    features={['Evidence-first recommendations', 'Daily operational briefings', 'Confidence and source records', 'Server-side AI guardrails']}
    guide={{
      href: '/blog/best-dealership-software',
      label: 'DEALERSHIP SOFTWARE BUYER’S GUIDE',
      heading: 'See how an intelligence layer fits into dealership software.',
      description: 'Compare systems of record, workflow tools, and operations intelligence by the decisions and handoffs each is meant to support.',
    }}
  />;
}
