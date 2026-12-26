import { PageHeader, TeamMemberForm } from '@/components/admin';

export default function NewTeamMemberPage() {
  return (
    <div>
      <PageHeader title="Add Member" backButton />
      <TeamMemberForm />
    </div>
  );
}
