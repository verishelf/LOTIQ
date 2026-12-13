'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import TrackedDemoLink from './TrackedDemoLink';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  CarFront,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Database,
  HeartHandshake,
  LayoutDashboard,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';

type View = 'Overview' | 'Inventory' | 'Recon' | 'Service';

const navigation: { label: View; icon: typeof LayoutDashboard }[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Inventory', icon: CarFront },
  { label: 'Recon', icon: Wrench },
  { label: 'Service', icon: HeartHandshake },
];

const vehicles = [
  { stock: 'SAMPLE-104', vehicle: '2024 Luxury SUV', days: 49, stage: 'Parts pending', exposure: '$2,400' },
  { stock: 'SAMPLE-118', vehicle: '2023 Premium Sedan', days: 34, stage: 'Inspection', exposure: '$1,150' },
  { stock: 'SAMPLE-126', vehicle: '2022 Performance Coupe', days: 21, stage: 'Photography', exposure: '$640' },
  { stock: 'SAMPLE-131', vehicle: '2024 Premium Crossover', days: 12, stage: 'Front line', exposure: '$0' },
];

const pipeline = [
  { name: 'Acquired', count: 3, tone: 'blue' },
  { name: 'Parts pending', count: 2, tone: 'amber' },
  { name: 'In repair', count: 1, tone: 'violet' },
  { name: 'Ready to list', count: 1, tone: 'green' },
];

export default function PublicDashboardDemo() {
  const [active, setActive] = useState<View>('Overview');
  const [leadCaptureNotice, setLeadCaptureNotice] = useState(false);

  useEffect(() => {
    setLeadCaptureNotice(new URLSearchParams(window.location.search).get('lead_capture') === 'unavailable');
  }, []);

  return (
    <main className="public-demo-shell">
      <aside className="public-demo-sidebar" aria-label="Sample dashboard navigation">
        <Link href="/" className="public-demo-brand"><span className="brand-mark">LQ</span><span>LOTIQ</span></Link>
        <div className="public-demo-sidebar-label">SAMPLE WORKSPACE</div>
        <nav className="public-demo-nav" role="tablist" aria-label="Sample dashboard sections" aria-orientation="vertical">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              id={`sample-tab-${label.toLowerCase()}`}
              type="button"
              role="tab"
              aria-selected={active === label}
              aria-controls="sample-panel"
              className={`public-demo-nav-link ${active === label ? 'active' : ''}`}
              onClick={() => setActive(label)}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="public-demo-sidebar-bottom">
          <p>Illustrative data only. No dealership systems are connected.</p>
          <TrackedDemoLink location="sample-dashboard-sidebar" className="public-demo-sidebar-cta">Request a personal walkthrough <ArrowRight size={14} /></TrackedDemoLink>
        </div>
      </aside>

      <div className="public-demo-main">
        <header className="public-demo-topbar">
          <div className="public-demo-topbar-title"><strong>LOTIQ Workspace</strong><span>/</span><span>Interactive sample</span></div>
          <div className="public-demo-topbar-actions">
            <span className="public-demo-sample-badge"><Database size={13} /> Sample data</span>
            <button type="button" className="public-demo-icon-button" aria-label="Notifications are disabled in the sample"><Bell size={17} /></button>
            <span className="public-demo-avatar" aria-label="Sample account">S</span>
          </div>
        </header>

        <div className="public-demo-content">
          {leadCaptureNotice && <div className="public-demo-lead-notice" role="status"><strong>The sample dashboard is ready.</strong> We couldn’t confirm that your walkthrough request was saved. You can still explore, or <TrackedDemoLink location="sample-dashboard-recovery" className="">return to the form</TrackedDemoLink>.</div>}
          <div className="public-demo-notice" role="note">
            <Sparkles size={16} />
            <span><strong>Illustrative dashboard demo.</strong> All figures and records are fictional examples—not live dealership data.</span>
          </div>

          <section role="tabpanel" id="sample-panel" aria-labelledby={`sample-tab-${active.toLowerCase()}`}>
            <div className="public-demo-page-heading">
              <div>
                <div className="eyebrow">CONNECTED WORKSPACE · SAMPLE</div>
                <h1>{active === 'Overview' ? 'Good morning, dealership team' : active === 'Service' ? 'Service follow-up' : `${active} intelligence`}</h1>
                <p>{active === 'Overview' ? 'A quick view of sample operating signals and next actions.' : active === 'Inventory' ? 'Review sample inventory age and estimated exposure.' : active === 'Recon' ? 'See where sample vehicles are moving—or waiting—in recon.' : 'Illustrative service opportunities ready for accountable follow-up.'}</p>
              </div>
              <span className="public-demo-context"><CheckCircle2 size={14} /> Self-guided preview</span>
            </div>

            {active === 'Overview' && <OverviewView onNavigate={setActive} />}
            {active === 'Inventory' && <InventoryView />}
            {active === 'Recon' && <ReconView />}
            {active === 'Service' && <ServiceView />}
          </section>

          <footer className="public-demo-footer">
            <span>Sample workspace · no sign-in or dealership connection</span>
            <TrackedDemoLink location="sample-dashboard-footer" className="">Request a personal walkthrough <ArrowUpRight size={13} /></TrackedDemoLink>
          </footer>
        </div>
      </div>
    </main>
  );
}

function OverviewView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return <>
    <div className="public-demo-kpis">
      <Metric icon={CircleDollarSign} label="Estimated profit exposure" value="$18,420" note="Illustrative estimate" tone="blue" />
      <Metric icon={Wrench} label="Vehicles in recon" value="7" note="Across sample workflow stages" tone="amber" />
      <Metric icon={Clock3} label="Average inventory age" value="36 days" note="Sample units only" tone="violet" />
      <Metric icon={CheckCircle2} label="Open actions" value="12" note="Assigned in this example" tone="green" />
    </div>

    <div className="public-demo-grid">
      <div className="public-demo-card">
        <div className="public-demo-card-heading"><div><h2>Inventory aging</h2><p>Illustrative sample units by age</p></div><button type="button" className="public-demo-text-button" onClick={() => onNavigate('Inventory')}>View inventory <ArrowRight size={13} /></button></div>
        <div className="public-demo-chart" role="img" aria-label="Sample inventory aging: 12 units in 0 to 30 days, 8 in 31 to 60 days, 4 in 61 to 90 days, and 2 over 90 days">
          {[['0–30 days', 48], ['31–60 days', 72], ['61–90 days', 45], ['90+ days', 26]].map(([label, height]) => <div className="public-demo-chart-column" key={label}><div className="public-demo-chart-bar-wrap"><i style={{ height: `${height}%` }} /></div><span>{label}</span></div>)}
        </div>
      </div>
      <div className="public-demo-card public-demo-priority-card">
        <div className="public-demo-card-heading"><div><h2><Sparkles size={15} /> Priority signal</h2><p>Example of an actionable prompt</p></div></div>
        <div className="public-demo-priority"><span className="public-demo-priority-tag">SAMPLE · RECON</span><h3>Parts delay may be holding up a vehicle</h3><p>A sample unit has been waiting in “Parts pending” longer than the example target.</p><button type="button" className="public-demo-action-button" onClick={() => onNavigate('Recon')}>See recon workflow <ArrowRight size={14} /></button></div>
      </div>
    </div>

    <div className="public-demo-card public-demo-table-card">
      <div className="public-demo-card-heading"><div><h2>Sample vehicles needing attention</h2><p>Fictional records · no customer names or VINs</p></div><button type="button" className="public-demo-text-button" onClick={() => onNavigate('Inventory')}>Explore inventory <ArrowRight size={13} /></button></div>
      <VehicleTable rows={vehicles.slice(0, 3)} />
    </div>
  </>;
}

function InventoryView() {
  return <div className="public-demo-card public-demo-table-card"><div className="public-demo-card-heading"><div><h2>Sample inventory</h2><p>Age, workflow status, and example exposure at a glance.</p></div><div className="public-demo-search"><Search size={14} /><span>Sample records</span></div></div><VehicleTable rows={vehicles} /></div>;
}

function ReconView() {
  return <div className="public-demo-recon-grid">{pipeline.map((stage) => <article className="public-demo-recon-column" key={stage.name}><h2>{stage.name}<span>{stage.count}</span></h2><div className={`public-demo-recon-line ${stage.tone}`} /><p>{stage.count === 1 ? '1 sample vehicle' : `${stage.count} sample vehicles`}</p><div className="public-demo-recon-card"><b>Sample workflow</b><span>Assigned owner and next step shown here</span><span className="public-demo-age"><Clock3 size={12} /> Example timeline</span></div></article>)}</div>;
}

function ServiceView() {
  const rows = [
    { item: 'Sample follow-up A', status: 'Needs review', value: '$1,240' },
    { item: 'Sample follow-up B', status: 'Contact planned', value: '$860' },
    { item: 'Sample follow-up C', status: 'Awaiting response', value: '$520' },
  ];
  return <div className="public-demo-card public-demo-table-card"><div className="public-demo-card-heading"><div><h2>Example service opportunities</h2><p>Illustrative only; estimated opportunities are not booked revenue.</p></div><span className="public-demo-context"><HeartHandshake size={14} /> Follow-up sample</span></div><div className="public-demo-service-list">{rows.map((row) => <div className="public-demo-service-row" key={row.item}><div className="public-demo-service-icon"><HeartHandshake size={16} /></div><div className="public-demo-service-info"><b>{row.item}</b><span>Example record · customer details omitted</span></div><span className="public-demo-status">{row.status}</span><strong>{row.value}</strong></div>)}</div></div>;
}

function Metric({ icon: Icon, label, value, note, tone }: { icon: typeof CircleDollarSign; label: string; value: string; note: string; tone: string }) {
  return <article className="public-demo-metric"><div className={`public-demo-metric-icon ${tone}`}><Icon size={16} /></div><span className="public-demo-metric-label">{label}</span><strong>{value}</strong><small>{note}</small></article>;
}

function VehicleTable({ rows }: { rows: typeof vehicles }) {
  return <div className="public-demo-table-scroll"><table className="public-demo-table"><thead><tr><th>Sample unit</th><th>Days in inventory</th><th>Current stage</th><th>Example exposure</th></tr></thead><tbody>{rows.map((row) => <tr key={row.stock}><td><b>{row.vehicle}</b><small>{row.stock}</small></td><td>{row.days} days</td><td><span className="public-demo-status">{row.stage}</span></td><td>{row.exposure}</td></tr>)}</tbody></table></div>;
}
