'use client';

import { useState } from 'react';
import { ErrorState, FormActions, FormCard, Input, PageHeader, PageLoading, Textarea } from '@/components/admin';
import { useSiteConfigs, useUpsertSiteConfig } from '@/hooks/api';
import { defaultHomeHighlights, HOME_HIGHLIGHTS_KEY, type HomeHighlights } from '@/config/homeHighlights';

function HighlightsForm({ initial }: { initial: HomeHighlights }) {
  const [formData, setFormData] = useState(initial);
  const saveMutation = useUpsertSiteConfig();

  const update = (changes: Partial<HomeHighlights>) => {
    saveMutation.reset();
    setFormData((prev) => ({ ...prev, ...changes }));
  };

  const updateStat = (index: number, changes: Partial<HomeHighlights['stats'][number]>) =>
    update({ stats: formData.stats.map((stat, i) => (i === index ? { ...stat, ...changes } : stat)) });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate({
      key: HOME_HIGHLIGHTS_KEY,
      value: formData,
      type: 'json',
      category: 'homepage',
      description: 'Homepage "Navigating the future" section',
    });
  };

  return (
    <FormCard error={saveMutation.isError ? 'Failed to save. Please try again.' : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Small heading"
          value={formData.eyebrow}
          onChange={(e) => update({ eyebrow: e.target.value })}
          required
        />
        <Input label="Title" value={formData.title} onChange={(e) => update({ title: e.target.value })} required />
        <Textarea
          label="Description"
          value={formData.description}
          onChange={(e) => update({ description: e.target.value })}
          rows={4}
          required
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {formData.stats.map((stat, index) => (
            <div key={index} className="grid grid-cols-[7rem_1fr] gap-3 p-4 border border-neutral-200 rounded-lg">
              <Input
                label={`Number ${index + 1}`}
                value={stat.value}
                onChange={(e) => updateStat(index, { value: e.target.value })}
                required
              />
              <Input
                label="Label"
                value={stat.label}
                onChange={(e) => updateStat(index, { label: e.target.value })}
                required
              />
            </div>
          ))}
        </div>

        <FormActions submitLabel="Save Changes" isSubmitting={saveMutation.isPending} />
        {saveMutation.isSuccess && <p className="text-sm text-green-700">Saved. The homepage is updated.</p>}
      </form>
    </FormCard>
  );
}

export default function AdminHomepagePage() {
  const { data, isLoading, error, refetch } = useSiteConfigs();

  if (isLoading) return <PageLoading />;
  if (error) return <ErrorState message="Failed to load homepage content" onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Homepage" description='Edit the "Navigating the future" section' />
      <HighlightsForm initial={{ ...defaultHomeHighlights, ...data?.configs[HOME_HIGHLIGHTS_KEY] }} />
    </div>
  );
}
