import type { Metadata } from 'next';
import BlogArticle from '../../../components/BlogArticle';
import { getBlogPost } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/seo';

const post = getBlogPost('best-auto-recon-software')!;
if (!post) throw new Error('Missing blog article: best-auto-recon-software');

export const metadata: Metadata = pageMetadata(post.seoTitle, post.description, `/blog/${post.slug}`, {
  type: 'article',
  title: post.title,
  description: post.description,
});

export default function BestAutoReconSoftwarePage() {
  return <BlogArticle post={post} />;
}
