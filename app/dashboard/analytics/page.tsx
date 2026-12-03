import DashboardShell,{AnalyticsPage} from '../../../components/DashboardShell';
import PlanGate from '../../../components/PlanGate';
export default function Page(){return <DashboardShell><PlanGate required="growth" feature="Advanced Analytics"><AnalyticsPage/></PlanGate></DashboardShell>}
