import DashboardShell from '../../../components/DashboardShell';
import IntegrationsPage from '../../../components/IntegrationsPage';
import ProfileSettings from '../../../components/ProfileSettings';
export default function Page(){return <DashboardShell><main className="content"><div className="page-title"><div><div className="eyebrow">SETTINGS · CONNECTIONS</div><h1>Integrations</h1><p>Connect the systems that power your dealership operations intelligence.</p></div><div className="date-chip"><ShieldBadge/> Connected workspace</div></div><div className="settings-stack"><ProfileSettings/><IntegrationsPage/></div></main></DashboardShell>}
function ShieldBadge(){return <span style={{display:'inline-flex',alignItems:'center',gap:6}}><span style={{width:7,height:7,borderRadius:99,background:'#0c9f72',display:'inline-block'}}/> Connected</span>}
