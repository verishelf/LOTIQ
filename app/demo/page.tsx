import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import DemoRequestForm from '../../components/DemoRequestForm';
import LandingNav from '../../components/LandingNav';
import SiteFooter from '../../components/SiteFooter';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata(
  'Request a Dealership Operations Walkthrough | LOTIQ',
  'Request a LOTIQ walkthrough tailored to your dealership priorities, then explore an interactive sample dashboard immediately after submitting.',
  '/demo',
);

export default function DemoPage() {
  return <main><LandingNav/><section className="demo-page"><div className="container demo-page-layout"><div className="demo-page-copy"><Link className="demo-back-link" href="/"><ArrowLeft size={14}/> LOTIQ home</Link><div className="eyebrow">A self-guided dealership walkthrough</div><h1>Explore the workflow behind your next best action.</h1><p>Tell us what your team is trying to improve. After you submit the form, you’ll go straight to an interactive sample LOTIQ dashboard—no customer or VIN data needed.</p><ul><li><CheckCircle2 size={16}/>Explore inventory, recon, and follow-up workflows</li><li><CheckCircle2 size={16}/>See example owners, deadlines, and operating signals</li><li><CheckCircle2 size={16}/>Preview the workspace without connecting dealership systems</li></ul><p className="demo-demo-note">The public dashboard uses fictional sample data only. It is not connected to your dealership or live systems.</p></div><div className="demo-form-card"><div className="eyebrow">VIEW THE DASHBOARD DEMO</div><h2>What should we focus on?</h2><p>Share your work contact and the operational issue you want to explore. The sample dashboard opens after successful submission.</p><DemoRequestForm/></div></div></section><SiteFooter/></main>;
}
