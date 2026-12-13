import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import DealershipProfitCalculator from '../../../components/DealershipProfitCalculator';
import LandingNav from '../../../components/LandingNav';
import SiteFooter from '../../../components/SiteFooter';
import { pageMetadata, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'Dealership Profit Recovery Calculator | LOTIQ',
  'Estimate how much your dealership could recover by reducing recon delays, aging inventory, and missed service follow-up.',
  '/tools/dealership-profit-recovery-calculator',
);

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'LOTIQ Dealership Profit Recovery Calculator',
  url: new URL('/tools/dealership-profit-recovery-calculator', siteUrl).toString(),
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'A free calculator for estimating dealership opportunity from faster recon, less aging inventory, and better service follow-up.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function CalculatorPage() {
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}/><LandingNav/><section className="calculator-hero"><div className="container"><Link className="calculator-breadcrumb" href="/">LOTIQ home <ArrowRight size={13}/><span>Tools</span></Link><div className="eyebrow">Free dealership operations tool</div><h1>Find the profit your dealership can recover.</h1><p>Estimate the monthly opportunity hidden in recon delays, aging inventory, and missed service follow-up. It takes about two minutes.</p><div className="calculator-hero-proof"><span><CheckCircle2 size={16}/>Conservative assumptions</span><span><CheckCircle2 size={16}/>No live data required</span><span><ShieldCheck size={16}/>Private by design</span></div></div></section><section className="calculator-section"><div className="container"><DealershipProfitCalculator/></div></section><section className="calculator-explainer"><div className="container calculator-explainer-grid"><div><div className="eyebrow">Why this matters</div><h2>Small delays compound across every rooftop.</h2><p>LOTIQ connects the operating signals that are usually split between inventory, recon, service, and leadership teams. The calculator gives you a directional starting point before you connect anything.</p></div><div className="calculator-explainer-list"><div><CheckCircle2 size={17}/><span><b>See the biggest opportunity first.</b> Separate recon, aging inventory, and service follow-up instead of hiding them in one score.</span></div><div><CheckCircle2 size={17}/><span><b>Use your own operating numbers.</b> The estimate responds to the inputs that matter to your team.</span></div><div><CheckCircle2 size={17}/><span><b>Turn the estimate into a workflow.</b> Use the report to decide which operating handoff to fix first.</span></div></div></div></section><SiteFooter/></main>;
}
