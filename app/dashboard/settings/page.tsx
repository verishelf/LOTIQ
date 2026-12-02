import DashboardShell from '../../../components/DashboardShell';
import IntegrationsPage from '../../../components/IntegrationsPage';
export default function Page(){return <DashboardShell><main className="content"><div className="page-title"><div><div className="eyebrow">SETTINGS · CONNECTIONS</div><h1>Integrations</h1><p>Connect the systems that power your dealership operations intelligence.</p></div><div className="date-chip"><ShieldBadge/> Private demo workspace</div></div><IntegrationsPage/></main></DashboardShell>}
function ShieldBadge(){return <span style={{display:'inline-flex',alignItems:'center',gap:6}}><span style={{width:7,height:7,borderRadius:99,background:'#0c9f72',display:'inline-block'}}/> Demo mode</span>}
