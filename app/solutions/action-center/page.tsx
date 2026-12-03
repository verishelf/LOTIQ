import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';
export const metadata: Metadata = pageMetadata('Dealership Action Center Software | LOTIQ', 'Assign dealership work with owners, deadlines, priorities, and evidence so operational issues do not disappear.', '/solutions/action-center');
import MarketingPage from '../../../components/MarketingPage';
export default function Page(){return <MarketingPage eyebrow="SOLUTION · ACTION CENTER" title="Recommendations only matter when someone owns them." description="Turn operational signals into assigned work with priorities, deadlines, departments, and a visible completion trail." type="actions" label="Action center" proof="18 open actions · 6 due today" features={['One queue across departments','Owners and deadlines','Priority and source context','Completion rate reporting']}/>}
