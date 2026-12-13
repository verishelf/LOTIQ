import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { siteName, siteUrl } from '../lib/seo';

const faqs = [
  { question: 'What is LOTIQ?', answer: 'LOTIQ is dealership operations intelligence software. It connects inventory, recon, service drive, workflow accountability, and management reporting so dealership teams can identify bottlenecks and assign the next action.' },
  { question: 'Who is LOTIQ for?', answer: 'LOTIQ is built for dealer principals, dealer groups, general managers, used-car managers, recon teams, service leaders, porters, detailers, and other dealership operators who need a shared view of operational work.' },
  { question: 'Does LOTIQ replace a dealership DMS or CRM?', answer: 'No. LOTIQ is designed as an intelligence and accountability layer above the systems a dealership already uses. The available data connections depend on the dealership setup and selected plan.' },
  { question: 'What problems does LOTIQ help dealerships manage?', answer: 'LOTIQ helps teams manage aging inventory, recon delays, blocked handoffs, unassigned work, wash status, service follow-up, pickup risk, and overdue operational actions.' },
  { question: 'How can a dealership start with LOTIQ?', answer: 'A dealership can begin by exploring the sample dashboard, using the profit recovery calculator, or requesting a walkthrough. A rollout can start with one rooftop and expand as the team connects additional workflows.' },
];

export default function HomeFaq() {
  const structuredData = { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${siteUrl}/#faq`, mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };
  return <section className="section home-faq" id="answers"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}/><div className="container home-faq-grid"><div className="section-heading"><div className="eyebrow">Straight answers</div><h2>What dealership teams ask about LOTIQ.</h2><p>LOTIQ is an operating intelligence layer for dealership teams. Get the short answer first, then explore the workflow behind it.</p><Link className="secondary-btn" href="/resources/dealership-operations-software">Read the dealership operations guide</Link></div><div className="home-faq-list">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<ChevronDown size={16}/></summary><p>{faq.answer}</p></details>)}</div></div></section>;
}
