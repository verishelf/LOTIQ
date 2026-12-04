import Link from 'next/link';
import LandingNav from './LandingNav';
import SiteFooter from './SiteFooter';
import TrackedDemoLink from './TrackedDemoLink';
import { siteName, siteUrl } from '../lib/seo';
import type { BlogPost } from '../lib/blog';

export default function BlogArticle({ post }: { post: BlogPost }) {
  const pageUrl = new URL(`/blog/${post.slug}`, siteUrl).toString();
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        author: { '@type': 'Organization', name: `${siteName} Editorial`, url: siteUrl },
        publisher: { '@type': 'Organization', name: siteName, url: siteUrl },
        articleSection: 'Dealership software buying guides',
        keywords: post.keywords,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: siteName, item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: new URL('/blog', siteUrl).toString() },
          { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
        ],
      },
    ],
  };

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <LandingNav />
    <article className="seo-guide blog-article">
      <header className="seo-guide-hero">
        <div className="container">
          <div className="eyebrow">DEALERSHIP SOFTWARE BUYING GUIDE</div>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <div className="blog-article-meta">
            <span>LOTIQ Editorial</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{post.displayDate}</time>
          </div>
          <div className="seo-guide-actions">
            <TrackedDemoLink location={`${post.slug}-hero`}>Request a walkthrough</TrackedDemoLink>
            <Link className="secondary-btn" href="/pricing/growth">See pricing</Link>
          </div>
        </div>
      </header>
      <div className="container seo-guide-layout">
        <aside className="seo-guide-toc" aria-label="Article sections">
          <strong>In this guide</strong>
          {post.sections.map(section => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
          <a href="#sources">Sources</a>
        </aside>
        <div className="seo-guide-content">
          <p className="seo-guide-lead">{post.intro}</p>
          <aside className="blog-editorial-note">
            This is a category-based buying guide, not an independently tested vendor ranking. Confirm feature availability, data connections, and pricing directly with each provider. LOTIQ is an operations-intelligence layer, not a DMS replacement.
          </aside>
          {post.sections.map(section => <section id={section.id} className="seo-guide-section" key={section.id}>
            <h2>{section.title}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
          </section>)}
          <section id="sources" className="seo-guide-section blog-sources">
            <h2>Sources and further reading</h2>
            <p>These links describe product categories or vendor-stated capabilities. They are included for verification, not as endorsements or independent performance comparisons.</p>
            <ul>{post.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
          </section>
          <section className="seo-guide-related">
            <h2>Keep exploring</h2>
            <p>Read a related LOTIQ guide or see how the operating layer fits your dealership workflows.</p>
            <div>{post.related.map(link => <Link href={link.href} key={link.href}>{link.label} →</Link>)}</div>
          </section>
        </div>
      </div>
    </article>
    <SiteFooter />
  </main>;
}
