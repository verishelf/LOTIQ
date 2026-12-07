import type { Metadata } from 'next';
import BlogArticle from '../../../components/BlogArticle';
import { getBlogPost } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/seo';

const post = getBlogPost('dealership-fixed-ops-kpis')!;
if (!post) throw new Error('Missing blog article: dealership-fixed-ops-kpis');

export const metadata: Metadata = {
  ...pageMetadata(post.seoTitle, post.description, `/blog/${post.slug}`, {
    type: 'article',
    title: post.title,
    description: post.description,
  }),
  keywords: post.keywords,
};

export default function DealershipFixedOpsKpisPage() {
  return <BlogArticle post={post} />;
}
