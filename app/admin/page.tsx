'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, FlaskConical, FolderKanban, Mail, Newspaper, Plus, Users, Wrench } from 'lucide-react';
import { useAuth, useBlogs, useProjects, useResearchList, useServices, useTeamMembers } from '@/hooks/api';
import { contactApi } from '@/lib/api';
import { getStatusVariant, PageHeader, StatusBadge } from '@/components/admin';

const quickActions = [
  { href: '/admin/projects/new', label: 'New project' },
  { href: '/admin/blogs/new', label: 'New blog post' },
  { href: '/admin/research/new', label: 'New research' },
  { href: '/admin/events/new', label: 'New event' },
  { href: '/admin/team/new', label: 'New team member' },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const services = useServices();
  const projects = useProjects();
  const blogs = useBlogs();
  const team = useTeamMembers();
  const research = useResearchList();
  const messages = useQuery({
    queryKey: ['contact', 'recent'],
    queryFn: () => contactApi.getAll({ limit: 5 }),
  });

  const stats = [
    { label: 'Messages', icon: Mail, href: '/admin/messages', query: messages, value: messages.data?.pagination.total },
    {
      label: 'Projects',
      icon: FolderKanban,
      href: '/admin/projects',
      query: projects,
      value: projects.data?.pagination?.total ?? projects.data?.projects.length,
    },
    { label: 'Services', icon: Wrench, href: '/admin/services', query: services, value: services.data?.length },
    { label: 'Research', icon: FlaskConical, href: '/admin/research', query: research, value: research.data?.length },
    {
      label: 'Blog posts',
      icon: Newspaper,
      href: '/admin/blogs',
      query: blogs,
      value: blogs.data?.pagination?.total ?? blogs.data?.blogs.length,
    },
    { label: 'Team', icon: Users, href: '/admin/team', query: team, value: team.data?.length },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={user?.name ? `Welcome, ${user.name}` : 'Dashboard'}
        description="What is on the website right now"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map(({ label, icon: Icon, href, query, value }) => (
          <Link
            key={label}
            href={href}
            className="bg-white border border-neutral-200 rounded-xl shadow-xs p-4 hover:border-neutral-400 transition-colors"
          >
            <div className="flex items-center justify-between text-neutral-500">
              <span className="text-sm">{label}</span>
              <Icon className="w-4 h-4" />
            </div>
            {query.isLoading ? (
              <div className="mt-2 h-8 w-12 bg-neutral-100 animate-pulse rounded" />
            ) : (
              <p className="mt-2 text-2xl font-semibold tabular-nums text-neutral-900">{value ?? '-'}</p>
            )}
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <Panel title="Recent messages" href="/admin/messages" className="lg:col-span-2">
          <PanelRows
            query={messages}
            empty="No messages yet"
            rows={messages.data?.submissions.slice(0, 5).map((message) => (
              <Row
                key={message.id}
                href="/admin/messages"
                title={message.subject}
                detail={`${message.name}, ${new Date(message.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}`}
                status={message.status}
              />
            ))}
          />
        </Panel>

        <div className="bg-white border border-neutral-200 rounded-xl shadow-xs p-5">
          <h2 className="font-semibold text-neutral-900 mb-3">Add content</h2>
          <div className="space-y-2">
            {quickActions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center gap-3 px-3 py-2.5 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
              >
                <Plus className="w-4 h-4 text-neutral-400" />
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Panel title="Recent projects" href="/admin/projects">
          <PanelRows
            query={projects}
            empty="No projects yet"
            rows={projects.data?.projects.slice(0, 4).map((project) => (
              <Row
                key={project.id}
                href={`/admin/projects/${project.id}`}
                title={project.name}
                detail={project.client}
                status={project.status}
              />
            ))}
          />
        </Panel>
        <Panel title="Recent blog posts" href="/admin/blogs">
          <PanelRows
            query={blogs}
            empty="No blog posts yet"
            rows={blogs.data?.blogs.slice(0, 4).map((blog) => (
              <Row
                key={blog.id}
                href={`/admin/blogs/${blog.id}`}
                title={blog.title}
                detail={blog.category}
                status={blog.publishedAt ? 'published' : 'draft'}
              />
            ))}
          />
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, href, className = '', children }: { title: string; href: string; className?: string; children: ReactNode }) {
  return (
    <section className={`bg-white border border-neutral-200 rounded-xl shadow-xs overflow-hidden ${className}`}>
      <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
        <h2 className="font-semibold text-neutral-900">{title}</h2>
        <Link href={href} className="inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-900">
          View all
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="divide-y divide-neutral-100">{children}</div>
    </section>
  );
}

function PanelRows({ query, rows, empty }: { query: { isLoading: boolean; isError: boolean }; rows?: ReactNode[]; empty: string }) {
  if (query.isLoading) {
    return [1, 2, 3].map((i) => (
      <div key={i} className="px-5 py-3.5">
        <div className="h-4 w-48 bg-neutral-100 rounded animate-pulse mb-2" />
        <div className="h-3 w-24 bg-neutral-100 rounded animate-pulse" />
      </div>
    ));
  }
  if (query.isError) return <p className="px-5 py-8 text-center text-sm text-red-600">Could not load this list.</p>;
  if (!rows?.length) return <p className="px-5 py-8 text-center text-sm text-neutral-500">{empty}</p>;
  return rows;
}

function Row({ href, title, detail, status }: { href: string; title: string; detail?: string; status: string }) {
  return (
    <Link href={href} className="flex items-center justify-between gap-4 px-5 py-3 hover:bg-neutral-50 transition-colors">
      <div className="min-w-0">
        <p className="text-sm font-medium text-neutral-900 truncate">{title}</p>
        <p className="text-sm text-neutral-500 truncate">{detail}</p>
      </div>
      <StatusBadge status={status} variant={getStatusVariant(status)} />
    </Link>
  );
}
