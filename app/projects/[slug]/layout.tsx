import type { Project } from '@/lib/api';
import { contentMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return contentMetadata<{ project: Project }>(`/projects/slug/${slug}`, `/projects/${slug}`, 'Project', ({ project }) => ({
    title: project.name,
    description:
      project.description ||
      `${project.name}${project.capacity ? ` (${project.capacity})` : ''}, client ${project.client}. Engineering consultancy by KES, Nepal.`,
    image: project.featuredImage,
  }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
