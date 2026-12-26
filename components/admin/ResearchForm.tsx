'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSaveResearch } from '@/hooks/api';
import type { Research } from '@/lib/api';
import { FormCard } from './FormCard';
import { Checkbox, FormActions, Input, Select, Textarea } from './FormInputs';
import { ImageUpload } from './ImageUpload';

export function ResearchForm({ research }: { research?: Research }) {
  const router = useRouter();
  const saveMutation = useSaveResearch(research?.id);
  const [formData, setFormData] = useState({
    title: research?.title ?? '',
    summary: research?.summary ?? '',
    image: research?.image ?? '',
    imageDisplay: research?.imageDisplay ?? ('thumbnail' as Research['imageDisplay']),
    link: research?.link ?? '',
    isActive: research?.isActive ?? true,
    sortOrder: research?.sortOrder ?? 0,
  });

  const update = (changes: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...changes }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate(formData, { onSuccess: () => router.push('/admin/research') });
  };

  return (
    <FormCard error={saveMutation.isError ? 'Failed to save research. Please try again.' : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => update({ title: e.target.value })}
          maxLength={255}
          required
        />
        <Textarea
          label="Summary / Description"
          value={formData.summary}
          onChange={(e) => update({ summary: e.target.value })}
          rows={6}
          required
        />
        <ImageUpload label="Photo" value={formData.image} onChange={(image) => update({ image })} />
        <Select
          label="Photo display"
          value={formData.imageDisplay}
          onChange={(e) => update({ imageDisplay: e.target.value as Research['imageDisplay'] })}
          options={[
            { value: 'thumbnail', label: 'Thumbnail (cropped, in a card)' },
            { value: 'full', label: 'Full (whole photo, full width)' },
          ]}
        />
        <Input
          label="Link"
          type="url"
          value={formData.link}
          onChange={(e) => update({ link: e.target.value })}
          placeholder="https://..."
          pattern="https?://.+"
          title="Must start with http:// or https://"
          maxLength={1000}
        />
        <Input
          label="Sort Order"
          type="number"
          value={formData.sortOrder}
          onChange={(e) => update({ sortOrder: parseInt(e.target.value) || 0 })}
        />
        <Checkbox
          id="isActive"
          label="Show on website"
          checked={formData.isActive}
          onChange={(e) => update({ isActive: e.target.checked })}
        />
        <FormActions
          submitLabel={research ? 'Update Research' : 'Add Research'}
          isSubmitting={saveMutation.isPending}
          onCancel={() => router.back()}
        />
      </form>
    </FormCard>
  );
}
