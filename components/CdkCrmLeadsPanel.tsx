'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';

type LeadRow = {
  id: string;
  activity_id: string;
  lead_type: string | null;
  source_created_at: string | null;
  source_name: string | null;
  sub_source: string | null;
};

export default function CdkCrmLeadsPanel() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadLeads = useCallback(async () => {
    if (!supabase) {
      setError('Supabase is not configured for this workspace.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const { data, error: queryError } = await supabase
      .from('cdk_crm_leads')
      .select('id,activity_id,lead_type,source_created_at,source_name,sub_source')
      .order('source_created_at', { ascending: false, nullsFirst: false })
      .limit(50);
    if (queryError) {
      setError('Could not load CDK CRM leads for this dealership. Check the connection or try again.');
      setLeads([]);
    } else {
      setLeads((data || []) as LeadRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { void loadLeads(); }, [loadLeads]);

  return (
    <div className="content cdk-leads-wrap">
      <div className="page-title">
        <div>
          <div className="eyebrow">CONNECTED CRM DATA</div>
          <h1>CRM lead activity</h1>
          <p>Review recent read-only lead events imported from your connected CDK CRM subscription.</p>
        </div>
      </div>
      <section className="card cdk-leads-panel">
        <div className="card-head">
          <div><h3>CDK CRM leads</h3><p>Latest read-only lead events from your dealership's CDK CRM subscription.</p></div>
          <button className="secondary-btn" type="button" onClick={() => void loadLeads()} disabled={loading}>
            <RefreshCw className={loading ? 'spin' : ''} size={13} /> {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>
        <p className="cdk-leads-privacy">Lead-owner assignment is not enabled until an assignment rule is selected. This view does not include customer contact details.</p>
        {error ? <div className="data-state" role="alert">{error}</div> : loading ? <div className="data-state">Loading CDK CRM leads…</div> : leads.length ? (
          <div className="table-scroll">
            <table className="data-table">
              <thead><tr><th>Lead activity</th><th>Lead type</th><th>Source</th><th>Received</th></tr></thead>
              <tbody>{leads.map(lead => (
                <tr key={lead.id}>
                  <td>{lead.activity_id}</td>
                  <td>{lead.lead_type || '—'}</td>
                  <td>{[lead.source_name, lead.sub_source].filter(Boolean).join(' / ') || '—'}</td>
                  <td>{lead.source_created_at ? new Date(lead.source_created_at).toLocaleString() : '—'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="data-state">No CDK CRM leads have been imported yet. Verify the connection and run a sync from Settings.</div>
        )}
        <div className="cdk-leads-footer"><span>{leads.length ? `Showing up to ${leads.length} recent lead events` : 'Read-only CRM import'}</span><Link href="/dashboard/settings">Manage the CDK connection →</Link></div>
      </section>
    </div>
  );
}
