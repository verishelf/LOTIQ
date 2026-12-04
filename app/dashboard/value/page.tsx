import DashboardShell,{Page} from '../../../components/DashboardShell';
import ValueTracker from '../../../components/ValueTracker';

export default function ValuePage(){
  return <DashboardShell><Page title="Value Tracker" subtitle="Separate estimated opportunity from measured outcomes. Keep the source, assumptions, and next owner visible."><ValueTracker/></Page></DashboardShell>;
}
