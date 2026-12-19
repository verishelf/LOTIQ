import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers3, Target } from 'lucide-react';

export default function GrowthConversionSection() {
  return (
    <section className="growth-section" id="growth-path">
      <div className="container">
        <div className="growth-section-head">
          <div>
            <div className="eyebrow">A measured path to expansion</div>
            <h2>Start with recon and aging inventory. Expand after the value is visible.</h2>
            <p>LOTIQ is designed for dealer groups with three to thirty rooftops. Begin with a paid operating pilot, prove the workflow with real data, then add service recovery and multi-rooftop control.</p>
          </div>
          <div className="growth-proof"><Target size={17}/><span><b>Proof before expansion</b><br/>Success is measured against agreed operating baselines.</span></div>
        </div>
        <div className="growth-grid">
          <article className="growth-card">
            <div className="growth-card-icon"><Layers3 size={18}/></div>
            <div className="eyebrow">Paid pilot</div>
            <h3>One to three rooftops. Eight to twelve weeks.</h3>
            <p>Connect the first operating signals, establish a baseline, and review weekly actions with the dealership team.</p>
            <ul><li><CheckCircle2 size={15}/>Recon cycle time and bottleneck visibility</li><li><CheckCircle2 size={15}/>Aging inventory and profit-risk review</li><li><CheckCircle2 size={15}/>Named owners, weekly scorecard, expansion decision</li></ul>
            <Link className="secondary-btn" href="/pilot" data-track-event="pilot_cta_click" data-track-location="homepage-growth-section">Review the pilot path <ArrowRight size={14}/></Link>
          </article>
          <article className="growth-card growth-card-dark">
            <div className="growth-card-icon"><Layers3 size={18}/></div>
            <div className="eyebrow">Enterprise groups</div>
            <h3>One control layer across the group.</h3>
            <p>For groups that need cross-rooftop visibility, local accountability, custom data adapters, and a rollout plan.</p>
            <ul><li><CheckCircle2 size={15}/>Platform fee plus per-rooftop structure</li><li><CheckCircle2 size={15}/>Executive reporting and group benchmarking</li><li><CheckCircle2 size={15}/>Custom scope reviewed with your operating team</li></ul>
            <Link className="primary-btn" href="/pilot#enterprise" data-track-event="enterprise_cta_click" data-track-location="homepage-growth-section">Discuss enterprise scope <ArrowRight size={14}/></Link>
          </article>
        </div>
        <p className="growth-disclaimer">Pilot scope, pricing, and success thresholds are proposed starting points. Final terms are agreed with each dealership group. No customer results are represented here.</p>
      </div>
    </section>
  );
}
