import type { Metadata } from 'next';
import BlogArticle from '../../../components/BlogArticle';
import { getBlogPost } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/seo';

const post = getBlogPost('best-dealership-inventory-software')!;
if (!post) throw new Error('Missing blog article: best-dealership-inventory-software');

export const metadata: Metadata = pageMetadata(post.seoTitle, post.description, `/blog/${post.slug}`, {
  type: 'article',
  title: post.title,
  description: post.description,
});

export default function BestDealershipInventorySoftwarePage() {
  return <BlogArticle post={post} />;
}
