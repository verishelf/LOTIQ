'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CarFront, CheckCircle2, Clock3, ListChecks, Wrench } from 'lucide-react';
import { buildDashboardPriorities, type PriorityCategory, type PriorityItem } from '../lib/dashboard-priorities';
import { useWorkspace } from './WorkspaceData';

type Filter = 'all' | PriorityCategory;
const labels: Record<Filter, string> = { all: 'All priorities', inventory: 'Inventory', service: 'Service follow-up', action: 'Overdue actions' };
const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value || 0);

export default function DashboardPriorityQueue() {
  const { inventory, opportunities, actions } = useWorkspace();
  const [filter, setFilter] = useState<Filter>('all');
  const items = useMemo(() => buildDashboardPriorities({ inventory, opportunities, actions }), [inventory, opportunities, actions]);
  const visibleItems = filter === 'all' ? items : items.filter(item => item.category === filter);
  const counts: Record<Filter, number> = {
    all: items.length,
    inventory: items.filter(item => item.category === 'inventory').length,
    service: items.filter(item => item.category === 'service').length,
    action: items.filter(item => item.category === 'action').length,
  };
  const inventoryExposure = items.filter(item => item.category === 'inventory').reduce((sum, item) => sum + (item.amount || 0), 0);
  const servicePipeline = items.filter(item => item.category === 'service').reduce((sum, item) => sum + (item.amount || 0), 0);

  return <section className="priority-queue card" aria-labelledby="priority-queue-title">
    <div className="priority-queue-heading">
      <div>
        <div className="eyebrow">PRIORITIZED FROM YOUR RECORDS</div>
        <h2 id="priority-queue-title">Next best moves</h2>
        <p>Specific items that may need attention across inventory, service, and team actions.</p>
      </div>
      <span className="priority-queue-count"><ListChecks size={15} /> {items.length} {items.length === 1 ? 'priority' : 'priorities'}</span>
    </div>

    <div className="priority-value-strip">
      <div><span>Estimated inventory exposure</span><strong>{money(inventoryExposure)}</strong><small>Estimated profit risk on queued units</small></div>
      <div><span>Stale service pipeline</span><strong>{money(servicePipeline)}</strong><small>Open opportunity amounts · not recovered revenue</small></div>
      <div><span>Overdue actions</span><strong>{counts.action}</strong><small>Past-due items without a completion status</small></div>
    </div>

    <div className="priority-filter-row" role="group" aria-label="Filter priorities by workflow">
      {(['all', 'inventory', 'service', 'action'] as Filter[]).map(option => <button key={option} type="button" className={filter === option ? 'active' : ''} aria-pressed={filter === option} onClick={() => setFilter(option)}>{labels[option]} <span>{counts[option]}</span></button>)}
    </div>

    {visibleItems.length ? <div className="priority-item-list">
      {visibleItems.slice(0, 8).map(item => <PriorityRow key={item.id} item={item} />)}
      {visibleItems.length > 8 && <div className="priority-more">Showing 8 of {visibleItems.length} matching priorities. Open a workflow to review the complete list.</div>}
    </div> : <div className="priority-empty"><CheckCircle2 size={19} /><div><b>{items.length ? `No ${labels[filter].toLowerCase()} in this priority queue` : 'No items currently meet the priority rules'}</b><p>Connected records remain available in their workflows; this queue highlights aged, stale, or past-due items.</p></div></div>}

    <div className="priority-rule-note"><AlertTriangle size={13} /><span>Rules: inventory at 45+ days or $5k+ estimated risk; open service opportunities without a follow-up in 7+ days; actions past due. These signals are estimates—not savings or guaranteed outcomes.</span></div>
  </section>;
}

function PriorityRow({ item }: { item: PriorityItem }) {
  const Icon = item.category === 'inventory' ? CarFront : item.category === 'service' ? Wrench : Clock3;
  const label = labels[item.category];
  return <article className="priority-item">
    <span className={`priority-item-icon ${item.category}`}><Icon size={16} /></span>
    <div className="priority-item-copy">
      <div className="priority-item-title"><b>{item.title}</b><span className={`priority-level ${item.level}`}>{item.level}</span></div>
      <p>{item.detail}</p>
    </div>
    <div className="priority-item-value">{item.amount !== null ? <><strong>{money(item.amount)}</strong><small>{item.amountLabel}</small></> : <small>{label}</small>}</div>
    <Link href={item.href} className="priority-review-link">Review <ArrowRight size={13} /><span className="sr-only"> {item.title}</span></Link>
  </article>;
}
