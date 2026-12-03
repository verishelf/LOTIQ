import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Automotive Service Opportunity Recovery | LOTIQ', 'Recover declined service revenue with follow-up ownership, approval visibility, and dealership service opportunity tracking.', '/solutions/service-recovery');
import MarketingPage from '../../../components/MarketingPage';
export default function Page(){return <MarketingPage eyebrow="SOLUTION · SERVICE RECOVERY" title="Recover the work your service lane already earned." description="Prioritize declined repairs, overdue follow-ups, and approval gaps with previewable outreach and an evidence trail your team can trust." type="service" label="Service recovery" proof="$18.6k open opportunity" features={['Prioritized recovery queue','Text, email, and call workflows','Preview before send','Customer and RO evidence timeline']}/>}
