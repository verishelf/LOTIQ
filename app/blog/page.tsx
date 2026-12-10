import Link from 'next/link';
import type { Metadata } from 'next';
import LandingNav from '../../components/LandingNav';
import SiteFooter from '../../components/SiteFooter';
import { blogPosts } from '../../lib/blog';
import { pageMetadata, siteName, siteUrl } from '../../lib/seo';

const description = 'Source-linked guides for dealership fixed operations, parts inventory, service workflows, used-car aging, and reconditioning.';
export const metadata: Metadata = pageMetadata('Dealership Software Guides and Insights', description, '/blog');

export default function BlogIndexPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Dealership Software Guides and Insights',
    description,
    url: new URL('/blog', siteUrl).toString(),
    isPartOf: { '@type': 'WebSite', name: siteName, url: siteUrl },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: blogPosts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
        name: post.title,
      })),
    },
  };

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <LandingNav />
    <header className="blog-index-hero">
      <div className="container">
        <div className="eyebrow">LOTIQ FIELD NOTES</div>
        <h1>Practical dealership guides for the work behind better operations.</h1>
        <p>Source-linked field guides for fixed operations, service workflows, inventory, and reconditioning. Start with the work your team needs to improve, then compare processes and tools against it.</p>
      </div>
    </header>
    <section className="container blog-index-content" aria-label="Dealership operations field guides">
      <div className="blog-index-grid">
        {blogPosts.map(post => <article className="blog-card" key={post.slug}>
          <div className="blog-card-label">DEALERSHIP FIELD GUIDE</div>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.excerpt}</p>
          <Link className="blog-card-link" href={`/blog/${post.slug}`}>Read the guide <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
      <div className="blog-index-note">
        <strong>No single process or software choice fits every dealership.</strong>
        <p>These guides explain practical workflows, useful measures, and what to compare. LOTIQ publishes criteria-based guidance, not independently scored vendor rankings.</p>
        <Link href="/resources/dealership-operations-software">Explore dealership operations software →</Link>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
