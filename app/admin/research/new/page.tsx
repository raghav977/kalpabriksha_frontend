import { ResearchForm, PageHeader } from '@/components/admin';

export default function NewResearchPage() {
  return (
    <div>
      <PageHeader title="Add Research" backButton />
      <ResearchForm />
    </div>
  );
}
