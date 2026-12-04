import Link from 'next/link';
import { ArrowRight, BarChart3, CheckCircle2, CircleDollarSign, GitBranch, MessageSquareText, Sparkles, Wrench } from 'lucide-react';
import LandingNav from './LandingNav';
import SiteFooter from './SiteFooter';

const icons: Record<string, React.ReactNode> = {
  sparkles: <Sparkles />,
  inventory: <CircleDollarSign />,
  recon: <Wrench />,
  service: <MessageSquareText />,
  actions: <CheckCircle2 />,
  analytics: <BarChart3 />,
  integrations: <GitBranch />,
};

type BuyerGuide = {
  href: string;
  label: string;
  heading: string;
  description: string;
};

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  type: string;
  features: string[];
  proof: string;
  label: string;
  guide?: BuyerGuide;
};

export default function MarketingPage({ eyebrow, title, description, type, features, proof, label, guide }: Props) {
  return <main>
    <LandingNav />
    <section className="marketing-hero">
      <div className="container marketing-hero-grid">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="hero-ctas">
            <Link className="primary-btn" href="/demo" data-track-event="demo_cta_click" data-track-location="solution-hero">
              Request a walkthrough <ArrowRight size={15} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
            </Link>
            <Link className="secondary-btn" href="/#how">See how it works</Link>
          </div>
        </div>
        <div className="marketing-preview">
          <div className="marketing-preview-top">
            <span>{label}</span>
            <span className="preview-live"><i /> Illustrative workspace view</span>
          </div>
          <div className="preview-hero-line">
            <div><small>Priority signal</small><b>{proof}</b></div>
            <span className="preview-score">Illustrative signal</span>
          </div>
          <div className="preview-lines">
            {features.slice(0, 3).map((feature, index) => <div key={feature}>
              <span className="preview-icon">{icons[type] || <Sparkles />}</span>
              <span><b>{feature}</b><small>{['Evidence attached · Ready to act', 'Assigned to owner · Due today', 'Tracked across departments'][index]}</small></span>
              <ArrowRight size={14} />
            </div>)}
          </div>
        </div>
      </div>
    </section>
    <section className="section alt marketing-content">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow">Designed for the work</div>
          <h2>{label} without another system to babysit.</h2>
          <p>LOTIQ adds intelligence above the tools your team already uses, then turns the signal into a clear, accountable next step.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature, index) => <div className="feature" key={feature}>
            <div className="icon">{icons[type] || <Sparkles />}</div>
            <h3>{feature}</h3>
            <p>{['See the problem in context with the exact records behind the recommendation.', 'Give every action an owner, a deadline, and a measurable reason to move.', 'Keep leaders and department teams aligned around one operating picture.'][index % 3]}</p>
          </div>)}
        </div>
      </div>
    </section>
    {guide && <section className="marketing-related-guide" aria-labelledby="marketing-guide-title">
      <div className="container">
        <div className="marketing-related-copy">
          <div className="eyebrow">{guide.label}</div>
          <h2 id="marketing-guide-title">{guide.heading}</h2>
          <p>{guide.description}</p>
        </div>
        <Link href={guide.href} className="marketing-related-link">
          Read the buyer’s guide <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>}
    <section className="marketing-cta">
      <div className="container">
        <div><div className="eyebrow">See the difference</div><h2>Move from “what happened?” to “what do we do next?”</h2></div>
        <Link className="primary-btn" href="/demo" data-track-event="demo_cta_click" data-track-location="solution-footer">
          Request a tailored walkthrough <ArrowRight size={15} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
        </Link>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
