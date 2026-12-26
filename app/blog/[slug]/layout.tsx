import type { Blog } from '@/lib/api';
import { contentMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return contentMetadata<{ blog: Blog }>(`/blogs/slug/${slug}`, `/blog/${slug}`, 'Blog', ({ blog }) => ({
    title: blog.title,
    description: blog.excerpt,
    image: blog.featuredImage,
  }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
