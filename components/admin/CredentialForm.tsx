'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSaveCredential } from '@/hooks/api';
import type { Credential } from '@/lib/api';
import { FormCard } from './FormCard';
import { Checkbox, FormActions, Input, ListInput } from './FormInputs';
import { FileUpload } from './FileUpload';

export function CredentialForm({ credential }: { credential?: Credential }) {
  const router = useRouter();
  const saveMutation = useSaveCredential(credential?.id);
  const [formData, setFormData] = useState({
    title: credential?.title ?? '',
    issuer: credential?.issuer ?? '',
    details: credential?.details.length ? credential.details : [''],
    documentUrl: credential?.documentUrl ?? '',
    buttonLabel: credential?.buttonLabel ?? 'View Document',
    isActive: credential?.isActive ?? true,
    sortOrder: credential?.sortOrder ?? 0,
  });

  const update = (changes: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...changes }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate(formData, { onSuccess: () => router.push('/admin/credentials') });
  };

  return (
    <FormCard error={saveMutation.isError ? 'Failed to save credential. Please try again.' : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="e.g., Certificate of Incorporation"
          maxLength={255}
          required
        />
        <Input
          label="Issued by"
          value={formData.issuer}
          onChange={(e) => update({ issuer: e.target.value })}
          maxLength={255}
          required
        />
        <ListInput
          label="Details"
          items={formData.details}
          onAdd={() => update({ details: [...formData.details, ''] })}
          onRemove={(index) => update({ details: formData.details.filter((_, i) => i !== index) })}
          onChange={(index, value) =>
            update({ details: formData.details.map((detail, i) => (i === index ? value : detail)) })
          }
          placeholder="e.g., Registration No: 327619/080/081"
        />
        <FileUpload
          label="Document (PDF)"
          value={formData.documentUrl}
          onChange={(documentUrl) => update({ documentUrl })}
        />
        <Input
          label="Button text"
          value={formData.buttonLabel}
          onChange={(e) => update({ buttonLabel: e.target.value })}
          maxLength={100}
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
          submitLabel={credential ? 'Update Credential' : 'Add Credential'}
          isSubmitting={saveMutation.isPending}
          onCancel={() => router.back()}
        />
      </form>
    </FormCard>
  );
}
