'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Activity, ArrowRight, BrainCircuit, Check, CircleHelp, Cloud, Database, ExternalLink, LockKeyhole, RefreshCw, ShieldCheck, Zap } from 'lucide-react';
import { useDashboardLocale } from './DashboardI18n';
import { supabase } from '../lib/supabase';
import { getConnectorDisplayState } from '../lib/integrations/connection-state';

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
  canManage: boolean;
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
  const [statusLoadError, setStatusLoadError] = useState('');
  const [message, setMessage] = useState('');
  const [messageKind, setMessageKind] = useState<'success' | 'error'>('success');
  const canManage = Boolean(state?.canManage) && !statusLoadError;
  const syncError = state?.connection?.last_error || (state?.latestRun?.status === 'failed' ? state.latestRun.error_message : null);
  const syncNeedsAttention = Boolean(syncError || state?.latestRun?.status === 'failed');
  const displayState = getConnectorDisplayState({
    loading: busy === 'load' && !state,
    unavailable: Boolean(statusLoadError),
    connectionStatus: state?.connection?.status,
    syncFailed: syncNeedsAttention,
  });
  const connected = displayState === 'connected' || displayState === 'sync-issue';
  const statusUnknown = displayState === 'loading' || displayState === 'unavailable';
  const connection = state?.connection ?? null;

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
    setStatusLoadError('');
    try {
      const result = await callApi('/api/integrations/cdk');
      setState(result as ConnectorState);
    } catch (error) {
      setStatusLoadError(error instanceof Error ? error.message : 'Could not load connector status.');
    } finally {
      setBusy(current => current === 'load' ? null : current);
    }
  }, [callApi]);

  useEffect(() => { void reload(); }, [reload]);

  async function connect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy('connect');
    setMessage('');
    try {
      await callApi('/api/integrations/cdk', 'POST', { subscriptionId });
      setSubscriptionId('');
      setMessage('Fortellis verified the subscription and LOTIQ saved the connection.');
      setMessageKind('success');
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not connect to CDK CRM.');
      setMessageKind('error');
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
      setMessageKind('success');
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'CDK CRM sync failed.');
      setMessageKind('error');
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
      setMessageKind('success');
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not disconnect CDK CRM.');
      setMessageKind('error');
    } finally {
      setBusy(null);
    }
  }

  const lastSuccessfulSync = connection?.last_successful_sync_at;
  const lastSynced = statusUnknown
    ? (statusLoadError ? 'Unavailable' : 'Loading…')
      : lastSuccessfulSync
      ? new Date(lastSuccessfulSync).toLocaleString()
      : 'Never';
  const latestRun = statusUnknown ? null : state?.latestRun;
  const statusLabel = {
    loading: 'Loading status…',
    unavailable: 'Status unavailable',
    connected: t('Connected'),
    'sync-issue': 'Connected · Sync issue',
    'needs-attention': 'Needs attention',
    disconnected: 'Not connected',
  }[displayState];
  const statusClass = displayState === 'connected'
    ? 'connected'
    : statusUnknown || displayState === 'sync-issue' || displayState === 'needs-attention'
      ? 'soon'
      : '';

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
        <div className="coverage-ring"><strong>{statusUnknown ? '—/1' : connected ? '1/1' : '0/1'}</strong><span>live connector</span></div>
      </div>

      <div className="integration-toolbar">
        <div><h3>{t('Integration catalog')}</h3><p>CDK CRM is the first live connector. Other cards are roadmap items, not working connections.</p></div>
      </div>

      <section className="integration-readiness card">
        <div className="integration-readiness-head"><div><div className="eyebrow">Before you connect live data</div><h3>Use a short readiness check.</h3><p>LOTIQ works above your existing systems. Confirm the operating definitions and data owner before a pilot review.</p></div><ShieldCheck size={21}/></div>
        <div className="integration-readiness-grid"><ReadinessItem title="Name the source of truth" text="Record which system owns inventory, recon status, service opportunity, and assignment data."/><ReadinessItem title="Set freshness expectations" text="Agree how often each source should sync and what happens when a sync is late or incomplete."/><ReadinessItem title="Choose a pilot owner" text="Give one person responsibility for definitions, weekly review, and follow-up with department leaders."/><ReadinessItem title="Start with safe access" text="Use read permissions first. Confirm the sample view before adding write actions or messaging."/></div>
      </section>

      <div className="integration-grid">
        <section className={`integration-card ${connected ? 'connected' : ''}`}>
          <div className="integration-card-top">
            <div className="integration-icon" style={{ background: '#2b6df314', color: '#2b6df3' }}><Database size={18} /></div>
            <span className={`integration-status ${statusClass}`}><i /> {statusLabel}</span>
          </div>
          <div className="integration-card-title">
            <div><span className="integration-category">CRM · FORTELLIS</span><h4>CDK CRM</h4></div>
            <button className="icon-button" type="button" aria-label="CDK CRM connection details" title="CDK CRM Get Sales Leads API"><CircleHelp size={15} /></button>
          </div>
          <p>Read-only import of CDK CRM (formerly Elead) sales lead events through Fortellis. App credentials stay on the server; the dealership provides its active Fortellis Subscription ID.</p>
          <div className="integration-fields"><span>Leads</span><span>Lead sources</span><span>Sync history</span></div>

          <div className="sync-line">
            <span><Activity size={13} /> Last successful sync: {lastSynced}</span>
            <b>{statusUnknown ? 'Unavailable' : connection ? `${connection.last_sync_record_count || 0} events` : 'No sync yet'}</b>
          </div>
          {latestRun && <div className="sync-line muted"><span>Latest run: {latestRun.status}</span><b>{latestRun.records_processed} processed</b></div>}
          {syncError && !statusLoadError && <p className="integration-error" role="alert">{syncError}</p>}
          {statusLoadError && <div className="integration-error" role="alert"><span>{statusLoadError}</span> <button type="button" className="link-btn integration-retry" onClick={() => void reload()} disabled={busy !== null}>Retry status</button></div>}

          {state && !statusLoadError && !state.credentialsConfigured && <p className="integration-setup-note">Fortellis app credentials are not configured on the server yet. Add FORTELLIS_API_KEY and FORTELLIS_API_SECRET in Vercel before connecting.</p>}

          {state && !statusLoadError && !canManage ? (
            <p className="integration-setup-note">Read-only connection status. Only dealership owners, admins, or managers can connect, sync, or disconnect this integration.</p>
          ) : state && !statusLoadError && canManage && connected ? (
            <div className="integration-actions">
              <button className="secondary-btn" type="button" onClick={() => void syncNow()} disabled={busy !== null}>
                {busy === 'sync' ? <RefreshCw className="spin" size={13} /> : <RefreshCw size={13} />} {busy === 'sync' ? t('Syncing…') : t('Sync now')}
              </button>
              <button className="link-btn" type="button" onClick={() => void disconnect()} disabled={busy !== null}>{busy === 'disconnect' ? 'Disconnecting…' : 'Disconnect'}</button>
            </div>
          ) : state && !statusLoadError && canManage && state.credentialsConfigured ? (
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

      {message && <div className={`integration-toast ${messageKind === 'error' ? 'error' : ''}`} role={messageKind === 'error' ? 'alert' : 'status'}><ExternalLink size={14} /> {message}</div>}
      <div className="integration-note"><ExternalLink size={15} /><span><b>{t('Need a custom connector?')}</b> <Link href="/demo">Contact LOTIQ to discuss a supported dealership integration.</Link></span></div>
    </div>
  );
}

function ReadinessItem({ title, text }: { title: string; text: string }) { return <div className="integration-readiness-item"><Check size={15}/><div><b>{title}</b><p>{text}</p></div></div>; }
