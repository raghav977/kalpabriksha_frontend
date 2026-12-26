'use client';

import { use } from 'react';
import { CredentialForm, ErrorState, LoadingSpinner, PageHeader } from '@/components/admin';
import { useCredential } from '@/hooks/api';

export default function EditCredentialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading, refetch } = useCredential(parseInt(id));

  return (
    <div>
      <PageHeader title="Edit Credential" backButton />
      {isLoading ? (
        <LoadingSpinner />
      ) : data ? (
        <CredentialForm key={data.id} credential={data} />
      ) : (
        <ErrorState message="Failed to load credential" onRetry={refetch} />
      )}
    </div>
  );
}
