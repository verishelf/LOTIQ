import Link from 'next/link';
import LandingNav from './LandingNav';
import SiteFooter from './SiteFooter';
import TrackedDemoLink from './TrackedDemoLink';
import { siteName, siteUrl } from '../lib/seo';

type Section = { title: string; body: string[]; bullets?: string[] };
type Props = {
  eyebrow: string;
  title: string;
  description: string;
  slug: string;
  sections: Section[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
};

export default function SeoGuidePage({ eyebrow, title, description, slug, sections, faqs, related }: Props) {
  const pageUrl = new URL(`/resources/${slug}`, siteUrl).toString();
  const faqEntities = faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  }));
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: siteName, url: siteUrl },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#software`,
        name: siteName,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: siteUrl,
        description: 'Dealership operations intelligence software for inventory, recon, service drive, and fixed operations teams.',
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#software` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: title,
        description,
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        author: { '@id': `${siteUrl}/#organization` },
        publisher: { '@id': `${siteUrl}/#organization` },
        about: { '@id': `${siteUrl}/#software` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'LOTIQ', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: new URL('/resources', siteUrl).toString() },
          { '@type': 'ListItem', position: 3, name: title, item: pageUrl },
        ],
      },
      { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqEntities },
    ],
  };

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <LandingNav />
    <article className="seo-guide">
      <header className="seo-guide-hero">
        <div className="container">
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="seo-guide-actions">
            <TrackedDemoLink location={`${slug}-hero`}>Request a walkthrough</TrackedDemoLink>
            <Link className="secondary-btn" href="/#pricing">See pricing</Link>
          </div>
        </div>
      </header>
      <div className="container seo-guide-layout">
        <aside className="seo-guide-toc">
          <strong>In this guide</strong>
          {sections.map(section => <a href={`#${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} key={section.title}>{section.title}</a>)}
          <a href="#common-questions">Common questions</a>
        </aside>
        <div className="seo-guide-content">
          <p className="seo-guide-lead">Dealership teams do not need another disconnected dashboard. They need a clear operating layer that connects the records they already use to the next accountable action.</p>
          {sections.map(section => <section id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="seo-guide-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
          </section>)}
          <section id="common-questions" className="seo-guide-section">
            <h2>Common questions</h2>
            <div className="seo-faqs">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
          </section>
          <section className="seo-guide-related">
            <h2>Explore LOTIQ</h2>
            <p>See how the operating layer fits the rest of your dealership workflow.</p>
            <div>{related.map(link => link.href === '/demo'
              ? <TrackedDemoLink className="" key={link.href} location={`${slug}-related`}>{link.label} →</TrackedDemoLink>
              : <Link href={link.href} key={link.href}>{link.label} →</Link>)}</div>
          </section>
        </div>
      </div>
    </article>
    <SiteFooter />
  </main>;
}
