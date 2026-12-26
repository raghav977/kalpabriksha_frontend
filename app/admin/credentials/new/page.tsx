import { CredentialForm, PageHeader } from '@/components/admin';

export default function NewCredentialPage() {
  return (
    <div>
      <PageHeader title="Add Credential" backButton />
      <CredentialForm />
    </div>
  );
}
