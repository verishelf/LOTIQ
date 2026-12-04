'use client';
import DashboardShell from '../../../components/DashboardShell';
import IntegrationsPage from '../../../components/IntegrationsPage';
import ProfileSettings from '../../../components/ProfileSettings';
import { useDashboardLocale } from '../../../components/DashboardI18n';
export default function Page(){return <DashboardShell><SettingsContent/></DashboardShell>}
function SettingsContent(){const {t}=useDashboardLocale();return <main className="content"><div className="page-title"><div><div className="eyebrow">{t('SETTINGS · CONNECTIONS')}</div><h1>{t('Integrations')}</h1><p>{t('Connect the systems that power your dealership operations intelligence.')}</p></div><div className="date-chip"><ShieldBadge/></div></div><div className="settings-stack"><ProfileSettings/><IntegrationsPage/></div></main>}
function ShieldBadge(){const {t}=useDashboardLocale();return <span style={{display:'inline-flex',alignItems:'center',gap:6}}><span style={{width:7,height:7,borderRadius:99,background:'#0c9f72',display:'inline-block'}}/> {t('Connected')}</span>}
