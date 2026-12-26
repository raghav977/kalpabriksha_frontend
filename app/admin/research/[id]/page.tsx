'use client';

import { use } from 'react';
import { ResearchForm, ErrorState, LoadingSpinner, PageHeader } from '@/components/admin';
import { useResearchItem } from '@/hooks/api';

export default function EditResearchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading, refetch } = useResearchItem(parseInt(id));

  return (
    <div>
      <PageHeader title="Edit Research" backButton />
      {isLoading ? (
        <LoadingSpinner />
      ) : data ? (
        <ResearchForm key={data.id} research={data} />
      ) : (
        <ErrorState message="Failed to load research" onRetry={refetch} />
      )}
    </div>
  );
}
