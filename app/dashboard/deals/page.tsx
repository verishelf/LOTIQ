import DashboardShell, { GenericPage } from '../../../components/DashboardShell';
import CdkCrmLeadsPanel from '../../../components/CdkCrmLeadsPanel';

export default function Page() {
  return (
    <DashboardShell>
      <GenericPage type="deals" />
      <CdkCrmLeadsPanel />
    </DashboardShell>
  );
}
