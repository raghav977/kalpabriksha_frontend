'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teamApi, type MemberType, type TeamMember } from '@/lib/api';
import { FormCard } from './FormCard';
import { Checkbox, FormActions, Input, Select, Textarea } from './FormInputs';
import { ImageUpload } from './ImageUpload';

export const memberTypeLabels: Record<MemberType, string> = {
  core: 'Team Member',
  intern: 'Intern',
  volunteer: 'Volunteer',
  assistant: 'Assistant',
};

const memberTypeOptions = Object.entries(memberTypeLabels).map(([value, label]) => ({ value, label }));

const departmentOptions = [
  { value: '', label: 'Select Department' },
  { value: 'Leadership', label: 'Leadership' },
  { value: 'Engineering', label: 'Engineering' },
  { value: 'Design', label: 'Design' },
  { value: 'Operations', label: 'Operations' },
  { value: 'Sales', label: 'Sales' },
  { value: 'Other', label: 'Other' },
];

export function TeamMemberForm({ member }: { member?: TeamMember }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    memberType: member?.memberType ?? ('core' as MemberType),
    duration: member?.duration ?? '',
    name: member?.name ?? '',
    position: member?.position ?? '',
    department: member?.department ?? '',
    email: member?.email ?? '',
    phone: member?.phone ?? '',
    bio: member?.bio ?? '',
    image: member?.image ?? '',
    linkedin: member?.linkedin ?? '',
    facebook: member?.facebook ?? '',
    twitter: member?.twitter ?? '',
    isActive: member?.isActive ?? true,
    sortOrder: member?.sortOrder ?? 0,
  });

  const isCore = formData.memberType === 'core';
  const hasDescription = isCore || formData.memberType === 'assistant';

  const update = (changes: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...changes }));

  const saveMutation = useMutation({
    mutationFn: (data: typeof formData) => (member ? teamApi.update(member.id, data) : teamApi.create(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team'] });
      router.push('/admin/team');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Clear fields the chosen type does not use, so hidden values are never published
    saveMutation.mutate({
      ...formData,
      ...(isCore
        ? { duration: '' }
        : { position: '', department: '', email: '', phone: '', linkedin: '', facebook: '', twitter: '' }),
      ...(!hasDescription && { bio: '' }),
    });
  };

  return (
    <FormCard error={saveMutation.isError ? 'Failed to save. Please try again.' : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-6">
          <div className="w-40 shrink-0">
            <ImageUpload
              label="Photo"
              value={formData.image}
              onChange={(image) => update({ image })}
              aspectRatio="square"
            />
          </div>

          <div className="flex-1 space-y-4">
            <Select
              label="Type"
              value={formData.memberType}
              onChange={(e) => update({ memberType: e.target.value as MemberType })}
              options={memberTypeOptions}
            />
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => update({ name: e.target.value })}
              maxLength={100}
              required
            />
            {isCore ? (
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Position"
                  value={formData.position}
                  onChange={(e) => update({ position: e.target.value })}
                  placeholder="e.g., Senior Engineer"
                  required
                />
                <Select
                  label="Department"
                  value={formData.department}
                  onChange={(e) => update({ department: e.target.value })}
                  options={departmentOptions}
                />
              </div>
            ) : (
              <Input
                label="Time Duration (optional)"
                value={formData.duration}
                onChange={(e) => update({ duration: e.target.value })}
                placeholder="e.g., Jan 2026 - Mar 2026 (3 months)"
                maxLength={100}
              />
            )}
          </div>
        </div>

        {isCore && (
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => update({ email: e.target.value })}
              required
            />
            <Input
              label="Phone"
              value={formData.phone}
              onChange={(e) => update({ phone: e.target.value })}
              placeholder="+977 xxx xxx xxxx"
            />
          </div>
        )}

        {hasDescription && (
          <Textarea
            label={isCore ? 'Bio' : 'Description (optional)'}
            value={formData.bio}
            onChange={(e) => update({ bio: e.target.value })}
            rows={3}
          />
        )}

        {isCore && (
          <div className="border-t border-neutral-200 pt-4">
            <p className="text-sm font-medium text-neutral-700 mb-3">Social Links</p>
            <div className="grid grid-cols-3 gap-4">
              <Input
                label="LinkedIn"
                value={formData.linkedin}
                onChange={(e) => update({ linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/..."
              />
              <Input
                label="Facebook"
                value={formData.facebook}
                onChange={(e) => update({ facebook: e.target.value })}
                placeholder="https://facebook.com/..."
              />
              <Input
                label="Twitter"
                value={formData.twitter}
                onChange={(e) => update({ twitter: e.target.value })}
                placeholder="https://twitter.com/..."
              />
            </div>
          </div>
        )}

        <div className="flex gap-6">
          <Input
            label="Sort Order"
            type="number"
            value={formData.sortOrder.toString()}
            onChange={(e) => update({ sortOrder: parseInt(e.target.value) || 0 })}
            className="w-32"
          />
          <div className="flex items-end pb-2">
            <Checkbox
              id="isActive"
              label="Active (visible on website)"
              checked={formData.isActive}
              onChange={(e) => update({ isActive: e.target.checked })}
            />
          </div>
        </div>

        <FormActions
          submitLabel={`${member ? 'Update' : 'Add'} ${memberTypeLabels[formData.memberType]}`}
          isSubmitting={saveMutation.isPending}
          onCancel={() => router.back()}
        />
      </form>
    </FormCard>
  );
}
