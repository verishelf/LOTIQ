import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Dealership Operations Integrations | LOTIQ', 'Add an intelligence layer above your DMS, CRM, spreadsheets, messaging, and dealership operating systems.', '/solutions/integrations');
import MarketingPage from '../../../components/MarketingPage';
export default function Page(){return <MarketingPage eyebrow="SOLUTION · INTEGRATIONS" title="Keep your stack. Add the intelligence layer." description="Connect DMS, CRM, service, inventory, and private AI systems through secure server-side adapters with clear coverage and sync visibility." type="integrations" label="Integration hub" proof="94% connected data coverage" features={['DMS and CRM connectors','Server-side credentials','Sync status and coverage','Custom adapter readiness']}/>}
