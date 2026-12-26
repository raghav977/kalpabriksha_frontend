'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { credentialsApi, Credential } from '@/lib/api';

const KEY = 'credentials';

/** Active items for the public site */
export function usePublicCredentials() {
  return useQuery({ queryKey: [KEY, 'public'], queryFn: credentialsApi.getPublic });
}

/** All items (admin) */
export function useCredentials() {
  return useQuery({ queryKey: [KEY, 'list'], queryFn: credentialsApi.getAll });
}

/** Single item (admin) */
export function useCredential(id: number) {
  return useQuery({
    queryKey: [KEY, 'detail', id],
    queryFn: () => credentialsApi.getById(id),
    enabled: !!id,
  });
}

/** Creates an item, or updates it when an id is given (admin) */
export function useSaveCredential(id?: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<Credential>) =>
      id ? credentialsApi.update(id, payload) : credentialsApi.create(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [KEY] }),
  });
}

export function useDeleteCredential() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => credentialsApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [KEY] }),
  });
}
