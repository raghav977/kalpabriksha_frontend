'use client';

import { Plus, Trash2 } from 'lucide-react';
import type { ProjectStatusPhase, ProjectStatusItem } from '@/types/project';

const generateId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 11);
};

export const createBlankStatusItem = (): ProjectStatusItem => ({
  id: generateId(),
  label: '',
  statusText: '',
});

export const createBlankStatusPhase = (): ProjectStatusPhase => ({
  id: generateId(),
  title: '',
  items: [createBlankStatusItem()],
});

interface ProjectStatusBuilderProps {
  label?: string;
  description?: string;
  value: ProjectStatusPhase[];
  onChange: (value: ProjectStatusPhase[]) => void;
}

export function ProjectStatusBuilder({
  label = 'Project Status',
  description = 'Add topics and the status of each of their sub-topics.',
  value,
  onChange,
}: ProjectStatusBuilderProps) {
  const updatePhase = (index: number, updater: (phase: ProjectStatusPhase) => ProjectStatusPhase) => {
    onChange(value.map((phase, phaseIndex) => (phaseIndex === index ? updater(phase) : phase)));
  };

  const handlePhaseTitleChange = (index: number, title: string) => {
    updatePhase(index, (phase) => ({ ...phase, title }));
  };

  const handleAddPhase = () => {
    onChange([...value, createBlankStatusPhase()]);
  };

  const handleRemovePhase = (index: number) => {
    const next = value.filter((_, phaseIndex) => phaseIndex !== index);
    onChange(next.length ? next : [createBlankStatusPhase()]);
  };

  const handleAddItem = (phaseIndex: number) => {
    updatePhase(phaseIndex, (phase) => ({
      ...phase,
      items: [...(phase.items || []), createBlankStatusItem()],
    }));
  };

  const handleRemoveItem = (phaseIndex: number, itemIndex: number) => {
    updatePhase(phaseIndex, (phase) => {
      const nextItems = (phase.items || []).filter((_, idx) => idx !== itemIndex);
      return {
        ...phase,
        items: nextItems.length ? nextItems : [createBlankStatusItem()],
      };
    });
  };

  const handleItemChange = (phaseIndex: number, itemIndex: number, payload: Partial<ProjectStatusItem>) => {
    updatePhase(phaseIndex, (phase) => ({
      ...phase,
      items: (phase.items || []).map((item, idx) =>
        idx === itemIndex ? { ...item, ...payload } : item
      ),
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700">{label}</label>
          {description && <p className="text-sm text-neutral-500 max-w-2xl">{description}</p>}
        </div>
      </div>

      <div className="space-y-4">
        {value.map((phase, phaseIndex) => {
          return (
            <div key={phase.id || phaseIndex} className="border border-neutral-200 rounded-2xl p-4 space-y-4 bg-white">
              <div className="flex flex-wrap items-start gap-4 justify-between">
                <div className="flex-1 min-w-55">
                  <label className="text-xs uppercase text-neutral-500 font-semibold">Topic</label>
                  <input
                    type="text"
                    value={phase.title}
                    onChange={(e) => handlePhaseTitleChange(phaseIndex, e.target.value)}
                    placeholder="e.g., Licensing"
                    className="w-full mt-1 px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePhase(phaseIndex)}
                  className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  aria-label="Remove topic"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {(phase.items || []).map((item, itemIndex) => (
                  <div
                    key={item.id || itemIndex}
                    className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_40px] gap-3 items-start"
                  >
                    <div>
                      <label className="text-xs uppercase text-neutral-500 font-semibold">Particular</label>
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => handleItemChange(phaseIndex, itemIndex, { label: e.target.value })}
                        placeholder="e.g., Feasibility Study"
                        className="w-full mt-1 px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase text-neutral-500 font-semibold">Status</label>
                      <textarea
                        value={item.statusText || ''}
                        onChange={(e) =>
                          handleItemChange(phaseIndex, itemIndex, { statusText: e.target.value })
                        }
                        placeholder="e.g., Applied / Obtained"
                        className="w-full mt-1 px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 min-h-11"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(phaseIndex, itemIndex)}
                      className="self-end mb-1 p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label="Remove sub topic"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleAddItem(phaseIndex)}
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900"
              >
                <Plus className="w-4 h-4" /> Add Sub Topic
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleAddPhase}
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900"
      >
        <Plus className="w-4 h-4" /> Add New Topic
      </button>
    </div>
  );
}
