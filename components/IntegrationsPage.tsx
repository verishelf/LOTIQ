'use client';

import { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowRight, BrainCircuit, Check, CircleHelp, Cloud, Database, ExternalLink, LockKeyhole, RefreshCw, ShieldCheck, Zap } from 'lucide-react';
import { useDashboardLocale } from './DashboardI18n';
import { supabase } from '../lib/supabase';

type Connection = {
  status: 'connected' | 'disconnected' | 'error';
  last_successful_sync_at: string | null;
  last_sync_record_count: number;
  last_error: string | null;
  updated_at: string;
};

type SyncRun = {
  status: 'running' | 'succeeded' | 'failed';
  records_processed: number;
  error_message: string | null;
  started_at: string;
  completed_at: string | null;
};

type ConnectorState = {
  credentialsConfigured: boolean;
  automationSecretConfigured: boolean;
  connection: Connection | null;
  latestRun: SyncRun | null;
};

const upcomingIntegrations = [
  { name: 'Reynolds & Reynolds', category: 'DMS', description: 'Bring dealership operations data into one intelligence layer.', icon: <Cloud size={18} />, color: '#7055d7', fields: ['Inventory', 'Deals', 'Customers'] },
  { name: 'Dealertrack', category: 'DMS', description: 'Connect sales, service, parts and inventory workflow data.', icon: <Zap size={18} />, color: '#da7a20', fields: ['Inventory', 'Service', 'Recon'] },
  { name: 'Salesforce', category: 'CRM', description: 'Recover missed follow-ups and align deal pipeline actions.', icon: <Activity size={18} />, color: '#1597c4', fields: ['Leads', 'Activities', 'Deals'] },
  { name: 'HubSpot', category: 'CRM', description: 'Sync customer touchpoints and follow-up opportunities.', icon: <RefreshCw size={18} />, color: '#ef7b35', fields: ['Contacts', 'Activities'] },
  { name: 'OpenAI / Private AI Gateway', category: 'AI', description: 'Power evidence-based briefings while keeping provider access server-side.', icon: <BrainCircuit size={18} />, color: '#12a474', fields: ['Briefings', 'Recommendations', 'Chat'] },
];

export default function IntegrationsPage() {
  const { t } = useDashboardLocale();
  const [state, setState] = useState<ConnectorState | null>(null);
  const [subscriptionId, setSubscriptionId] = useState('');
  const [busy, setBusy] = useState<'load' | 'connect' | 'sync' | 'disconnect' | null>('load');
  const [message, setMessage] = useState('');
  const connected = state?.connection?.status === 'connected';

  const callApi = useCallback(async (path: string, method = 'GET', body?: Record<string, string>) => {
    if (!supabase) throw new Error('Supabase is not configured for this workspace.');
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error('Sign in to manage dealership integrations.');
    const response = await fetch(path, {
      method,
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'The integration request could not be completed.');
    return result;
  }, []);

  const reload = useCallback(async () => {
    setBusy('load');
    try {
      const result = await callApi('/api/integrations/cdk');
      setState(result as ConnectorState);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not load connector status.');
    } finally {
      setBusy(current => current === 'load' ? null : current);
    }
  }, [callApi]);

  useEffect(() => { void reload(); }, [reload]);

  async function connect(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy('connect');
    setMessage('');
    try {
      await callApi('/api/integrations/cdk', 'POST', { subscriptionId });
      setSubscriptionId('');
      setMessage('Fortellis verified the subscription and LOTIQ saved the connection.');
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not connect to CDK CRM.');
    } finally {
      setBusy(null);
    }
  }

  async function syncNow() {
    setBusy('sync');
    setMessage('');
    try {
      const result = await callApi('/api/integrations/cdk/sync', 'POST');
      setMessage(`Sync completed. ${Number(result.recordsProcessed || 0)} lead events processed.`);
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'CDK CRM sync failed.');
      await reload();
    } finally {
      setBusy(null);
    }
  }

  async function disconnect() {
    setBusy('disconnect');
    setMessage('');
    try {
      await callApi('/api/integrations/cdk', 'DELETE');
      setMessage('CDK CRM has been disconnected.');
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not disconnect CDK CRM.');
    } finally {
      setBusy(null);
    }
  }

  const lastSynced = state?.connection?.last_successful_sync_at
    ? new Date(state.connection.last_successful_sync_at).toLocaleString()
    : 'Never';
  const latestRun = state?.latestRun;

  return (
    <div className="integrations-page">
      <div className="integration-summary card">
        <div className="integration-summary-copy">
          <div className="eyebrow">{t('Connected systems')}</div>
          <h2>{t('One secure layer above your dealership stack.')}</h2>
          <p>{t('Connect your DMS, CRM, service and AI tools. LOTIQ keeps credentials server-side and only analyzes the records your team authorizes.')}</p>
          <div className="security-pills">
            <span><ShieldCheck size={14} /> {t('Server-side credentials')}</span>
            <span><Check size={14} /> {t('Read permissions first')}</span>
            <span><Activity size={14} /> {t('Full audit trail')}</span>
          </div>
        </div>
        <div className="coverage-ring"><strong>{connected ? '1/1' : '0/1'}</strong><span>live connector</span></div>
      </div>

      <div className="integration-toolbar">
        <div><h3>{t('Integration catalog')}</h3><p>CDK CRM is the first live connector. Other cards are roadmap items, not working connections.</p></div>
      </div>

      <div className="integration-grid">
        <section className={`integration-card ${connected ? 'connected' : ''}`}>
          <div className="integration-card-top">
            <div className="integration-icon" style={{ background: '#2b6df314', color: '#2b6df3' }}><Database size={18} /></div>
            <span className={`integration-status ${connected ? 'connected' : state?.connection?.status === 'error' ? 'soon' : ''}`}>
              <i /> {connected ? t('Connected') : state?.connection?.status === 'error' ? 'Needs attention' : 'Not connected'}
            </span>
          </div>
          <div className="integration-card-title">
            <div><span className="integration-category">CRM · FORTELLIS</span><h4>CDK CRM</h4></div>
            <button className="icon-button" type="button" aria-label="CDK CRM connection details" title="CDK CRM Get Sales Leads API"><CircleHelp size={15} /></button>
          </div>
          <p>Read-only import of CDK CRM (formerly Elead) sales lead events through Fortellis. App credentials stay on the server; the dealership provides its active Fortellis Subscription ID.</p>
          <div className="integration-fields"><span>Leads</span><span>Lead sources</span><span>Sync history</span></div>

          <div className="sync-line">
            <span><Activity size={13} /> Last successful sync: {lastSynced}</span>
            <b>{state?.connection ? `${state.connection.last_sync_record_count || 0} events` : 'No sync yet'}</b>
          </div>
          {latestRun && <div className="sync-line muted"><span>Latest run: {latestRun.status}</span><b>{latestRun.records_processed} processed</b></div>}
          {state?.connection?.last_error && <p className="integration-error" role="alert">{state.connection.last_error}</p>}

          {!state?.credentialsConfigured && <p className="integration-setup-note">Fortellis app credentials are not configured on the server yet. Add FORTELLIS_API_KEY and FORTELLIS_API_SECRET in Vercel before connecting.</p>}

          {connected ? (
            <div className="integration-actions">
              <button className="secondary-btn" type="button" onClick={syncNow} disabled={busy !== null}>
                {busy === 'sync' ? <RefreshCw className="spin" size={13} /> : <RefreshCw size={13} />} {busy === 'sync' ? t('Syncing…') : t('Sync now')}
              </button>
              <button className="link-btn" type="button" onClick={disconnect} disabled={busy !== null}>{busy === 'disconnect' ? 'Disconnecting…' : 'Disconnect'}</button>
            </div>
          ) : state?.credentialsConfigured ? (
            <form className="integration-actions cdk-subscription-form" onSubmit={connect}>
              <label htmlFor="cdk-subscription-id">Active dealership Subscription ID</label>
              <input id="cdk-subscription-id" className="input" type="text" autoComplete="off" value={subscriptionId} onChange={event => setSubscriptionId(event.target.value)} placeholder="Enter Subscription ID" maxLength={250} required disabled={busy !== null} />
              <button className="primary-btn" type="submit" disabled={busy !== null || !subscriptionId.trim()}>
                {busy === 'connect' ? 'Verifying…' : 'Verify & connect'} <ArrowRight size={13} style={{ verticalAlign: 'middle', marginLeft: 4 }} />
              </button>
            </form>
          ) : null}

          <div className="integration-note-inline">
            <LockKeyhole size={13} />
            {state?.automationSecretConfigured
              ? 'CRON_SECRET is configured. Confirm the Vercel deployment is using the daily 10:00 UTC schedule.'
              : 'Daily sync is not active yet. Configure CRON_SECRET in Vercel to authorize the scheduled job.'}
          </div>
        </section>

        {upcomingIntegrations.map(item => (
          <section className="integration-card" key={item.name}>
            <div className="integration-card-top">
              <div className="integration-icon" style={{ background: `${item.color}14`, color: item.color }}>{item.icon}</div>
              <span className="integration-status soon"><i /> {t('Coming soon')}</span>
            </div>
            <div className="integration-card-title">
              <div><span className="integration-category">{item.category}</span><h4>{item.name}</h4></div>
              <button className="icon-button" type="button" aria-label={`About ${item.name}`} disabled><CircleHelp size={15} /></button>
            </div>
            <p>{item.description}</p>
            <div className="integration-fields">{item.fields.map(field => <span key={field}>{field}</span>)}</div>
            <div className="sync-line muted"><span><LockKeyhole size={12} /> Not connected</span></div>
            <div className="integration-actions"><button className="primary-btn" type="button" disabled>{t('Coming soon')}</button></div>
          </section>
        ))}
      </div>

      {message && <div className="integration-toast" role="status"><ExternalLink size={14} /> {message}</div>}
      <div className="integration-note"><ExternalLink size={15} /><span><b>{t('Need a custom connector?')}</b> Contact LOTIQ to discuss a supported dealership integration.</span></div>
    </div>
  );
}
