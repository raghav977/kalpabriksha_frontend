'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { researchApi, Research } from '@/lib/api';

const KEY = 'research';

/** Active items for the public site */
export function usePublicResearch() {
  return useQuery({ queryKey: [KEY, 'public'], queryFn: researchApi.getPublic });
}

/** All items (admin) */
export function useResearchList() {
  return useQuery({ queryKey: [KEY, 'list'], queryFn: researchApi.getAll });
}

/** Single item (admin) */
export function useResearchItem(id: number) {
  return useQuery({
    queryKey: [KEY, 'detail', id],
    queryFn: () => researchApi.getById(id),
    enabled: !!id,
  });
}

/** Creates an item, or updates it when an id is given (admin) */
export function useSaveResearch(id?: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<Research>) =>
      id ? researchApi.update(id, payload) : researchApi.create(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [KEY] }),
  });
}

export function useDeleteResearch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => researchApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [KEY] }),
  });
}
