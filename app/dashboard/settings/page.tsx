'use client';
import DashboardShell from '../../../components/DashboardShell';
import IntegrationsPage from '../../../components/IntegrationsPage';
import ProfileSettings from '../../../components/ProfileSettings';
import { useDashboardLocale } from '../../../components/DashboardI18n';
export default function Page(){return <DashboardShell><SettingsContent/></DashboardShell>}
function SettingsContent(){const {t}=useDashboardLocale();return <main className="content"><div className="page-title"><div><div className="eyebrow">{t('SETTINGS · CONNECTIONS')}</div><h1>{t('Integrations')}</h1><p>{t('Connect the systems that power your dealership operations intelligence.')}</p></div></div><div className="settings-stack"><ProfileSettings/><IntegrationsPage/></div></main>}
