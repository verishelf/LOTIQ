import type { Metadata } from 'next';
import BlogArticle from '../../../components/BlogArticle';
import { getBlogPost } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/seo';

const post = getBlogPost('dealership-parts-inventory-management')!;
if (!post) throw new Error('Missing blog article: dealership-parts-inventory-management');

export const metadata: Metadata = {
  ...pageMetadata(post.seoTitle, post.description, `/blog/${post.slug}`, {
    type: 'article',
    title: post.title,
    description: post.description,
  }),
  keywords: post.keywords,
};

export default function DealershipPartsInventoryManagementPage() {
  return <BlogArticle post={post} />;
}
