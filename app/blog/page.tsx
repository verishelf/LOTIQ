import Link from 'next/link';
import type { Metadata } from 'next';
import LandingNav from '../../components/LandingNav';
import SiteFooter from '../../components/SiteFooter';
import { blogPosts } from '../../lib/blog';
import { pageMetadata, siteName, siteUrl } from '../../lib/seo';

const description = 'Practical, source-linked buying guides for dealership software, inventory management, and recon workflows. Compare by fit, data, and accountability.';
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
        <h1>Dealership software, compared by the work it needs to do.</h1>
        <p>Practical buyer’s guides for dealer teams evaluating operations, inventory, and reconditioning tools. Start with your workflow, then compare systems against it.</p>
      </div>
    </header>
    <section className="container blog-index-content" aria-label="Dealership software buying guides">
      <div className="blog-index-grid">
        {blogPosts.map(post => <article className="blog-card" key={post.slug}>
          <div className="blog-card-label">BUYER’S GUIDE</div>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.excerpt}</p>
          <Link className="blog-card-link" href={`/blog/${post.slug}`}>Read the guide <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
      <div className="blog-index-note">
        <strong>No universal “number one” software fits every dealership.</strong>
        <p>These guides explain what to compare and where product categories differ. LOTIQ publishes criteria-based guidance, not independently scored rankings.</p>
        <Link href="/resources/dealership-operations-software">Explore dealership operations software →</Link>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
