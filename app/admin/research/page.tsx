'use client';

import Link from 'next/link';
import { DataTable, ErrorState, PageHeader, StatusBadge } from '@/components/admin';
import { useDeleteResearch, useResearchList } from '@/hooks/api';
import type { Research } from '@/lib/api';

const columns = [
  {
    key: 'title',
    header: 'Title',
    render: (item: Research) => <span className="font-medium text-neutral-900">{item.title}</span>,
  },
  {
    key: 'summary',
    header: 'Summary',
    render: (item: Research) => <p className="text-sm text-neutral-600 truncate max-w-md">{item.summary}</p>,
  },
  {
    key: 'isActive',
    header: 'Status',
    render: (item: Research) => (
      <StatusBadge status={item.isActive ? 'Active' : 'Hidden'} variant={item.isActive ? 'success' : 'default'} />
    ),
  },
];

export default function AdminResearchPage() {
  const { data = [], isLoading, error, refetch } = useResearchList();
  const deleteMutation = useDeleteResearch();

  if (error) return <ErrorState message="Failed to load research" onRetry={refetch} />;

  return (
    <div>
      <PageHeader
        title="Research"
        description="Manage the research shown on the website"
        action={
          <Link
            href="/admin/research/new"
            className="bg-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
          >
            + Add Research
          </Link>
        }
      />
      {deleteMutation.isError && (
        <p className="mb-4 text-sm text-red-600">Failed to delete. Please try again.</p>
      )}
      <DataTable
        data={data}
        columns={columns}
        isLoading={isLoading}
        emptyMessage="No research yet"
        emptyAction={{ href: '/admin/research/new', label: 'Add research' }}
        editHref={(item) => `/admin/research/${item.id}`}
        onDelete={(id) => deleteMutation.mutate(id)}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
