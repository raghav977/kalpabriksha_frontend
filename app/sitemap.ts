import type { MetadataRoute } from "next";
import { pageSeo } from "@/config/seo";
import type { Blog, Project } from "@/lib/api";
import { BASE_URL, fetchPublic } from "@/lib/seo";
import type { Event } from "@/types/event";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, blogs, events] = await Promise.all([
    fetchPublic<{ projects: Project[] }>("/projects?active=true&limit=100"),
    fetchPublic<{ blogs: Blog[] }>("/blogs/published?limit=100"),
    fetchPublic<{ events: Event[] }>("/events/public?limit=100"),
  ]);

  const item = (path: string, updatedAt?: string) => ({
    url: `${BASE_URL}${path}`,
    ...(updatedAt && { lastModified: new Date(updatedAt) }),
  });

  return [
    ...Object.keys(pageSeo).map((path) => item(path === "/" ? "" : path)),
    ...(projects?.projects ?? []).map((project) => item(`/projects/${project.slug}`, project.updatedAt)),
    ...(blogs?.blogs ?? []).map((blog) => item(`/blog/${blog.slug}`, blog.updatedAt)),
    ...(events?.events ?? []).map((event) => item(`/events/${event.id}`, event.updatedAt)),
  ];
}
