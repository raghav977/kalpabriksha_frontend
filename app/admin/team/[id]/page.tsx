'use client';

import { use } from 'react';
import { ErrorState, LoadingSpinner, PageHeader, TeamMemberForm } from '@/components/admin';
import { useTeamMember } from '@/hooks/api';

export default function EditTeamMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: member, isLoading, refetch } = useTeamMember(parseInt(id));

  return (
    <div>
      <PageHeader title="Edit Member" backButton />
      {isLoading ? (
        <LoadingSpinner />
      ) : member ? (
        <TeamMemberForm key={member.id} member={member} />
      ) : (
        <ErrorState message="Failed to load member" onRetry={refetch} />
      )}
    </div>
  );
}
