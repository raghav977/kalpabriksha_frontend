'use client';

import Link from 'next/link';
import { DataTable, ErrorState, PageHeader, StatusBadge } from '@/components/admin';
import { useDeleteCredential, useCredentials } from '@/hooks/api';
import type { Credential } from '@/lib/api';

const columns = [
  {
    key: 'title',
    header: 'Title',
    render: (item: Credential) => <span className="font-medium text-neutral-900">{item.title}</span>,
  },
  {
    key: 'issuer',
    header: 'Issued by',
    render: (item: Credential) => <p className="text-sm text-neutral-600 truncate max-w-md">{item.issuer}</p>,
  },
  {
    key: 'isActive',
    header: 'Status',
    render: (item: Credential) => (
      <StatusBadge status={item.isActive ? 'Active' : 'Hidden'} variant={item.isActive ? 'success' : 'default'} />
    ),
  },
];

export default function AdminCredentialsPage() {
  const { data = [], isLoading, error, refetch } = useCredentials();
  const deleteMutation = useDeleteCredential();

  if (error) return <ErrorState message="Failed to load credentials" onRetry={refetch} />;

  return (
    <div>
      <PageHeader
        title="Credentials"
        description="Manage the credentials shown on the website"
        action={
          <Link
            href="/admin/credentials/new"
            className="bg-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
          >
            + Add Credential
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
        emptyMessage="No credentials yet"
        emptyAction={{ href: '/admin/credentials/new', label: 'Add credential' }}
        editHref={(item) => `/admin/credentials/${item.id}`}
        onDelete={(id) => deleteMutation.mutate(id)}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
