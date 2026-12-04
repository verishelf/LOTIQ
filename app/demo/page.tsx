import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import DemoRequestForm from '../../components/DemoRequestForm';
import LandingNav from '../../components/LandingNav';
import SiteFooter from '../../components/SiteFooter';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'Request a Dealership Operations Walkthrough | LOTIQ',
  'Request a LOTIQ walkthrough tailored to your dealership priorities: recon bottlenecks, aging inventory, service follow-up, and accountable actions.',
  '/demo',
);

export default function DemoPage() {
  return <main><LandingNav/><section className="demo-page"><div className="container demo-page-layout"><div className="demo-page-copy"><Link className="demo-back-link" href="/"><ArrowLeft size={14}/> LOTIQ home</Link><div className="eyebrow">A focused dealership walkthrough</div><h1>See the workflow behind your next best action.</h1><p>Tell us what your team is trying to improve. We’ll tailor the walkthrough to your dealership role and operating priority—no customer or VIN data needed.</p><ul><li><CheckCircle2 size={16}/>See inventory, recon, or follow-up workflows</li><li><CheckCircle2 size={16}/>Discuss owners, deadlines, and value tracking</li><li><CheckCircle2 size={16}/>Review fit before connecting dealership systems</li></ul><p className="demo-demo-note">LOTIQ’s public workspace examples are illustrative. Any impact estimates should be validated against your dealership’s own records.</p></div><div className="demo-form-card"><div className="eyebrow">REQUEST A WALKTHROUGH</div><h2>What should we focus on?</h2><p>Share your work contact and the operational issue you want to explore.</p><DemoRequestForm/></div></div></section><SiteFooter/></main>;
}
