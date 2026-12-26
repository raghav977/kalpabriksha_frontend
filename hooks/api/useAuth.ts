'use client';

import { useCallback } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi, setAuthToken, clearAuthToken, getAuthToken } from '@/lib/api';

// Query Keys
export const authKeys = {
  me: ['auth', 'me'] as const,
};

// Auth state interface
export interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  } | null;
  isLoading: boolean;
}

// Login credentials
export interface LoginCredentials {
  email: string;
  password: string;
}

// Register data
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: string;
}

/**
 * Hook to manage authentication state
 */
export function useAuth() {
  const queryClient = useQueryClient();

  // Kept in the query cache so the admin layout and the login page share it
  const { data: user = null, isPending } = useQuery({
    queryKey: authKeys.me,
    queryFn: async (): Promise<AuthState['user']> => {
      if (!getAuthToken()) return null;
      try {
        return (await authApi.me()).user;
      } catch {
        // Token invalid or expired
        clearAuthToken();
        return null;
      }
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const authState: AuthState = {
    isAuthenticated: !!user,
    user,
    isLoading: isPending,
  };

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      setAuthToken(data.token);
      queryClient.setQueryData(authKeys.me, data.user);
    },
  });
  
  // Register mutation
  const registerMutation = useMutation({
    mutationFn: (data: RegisterData) => authApi.register(data),
    onSuccess: (data) => {
      setAuthToken(data.token);
      queryClient.setQueryData(authKeys.me, data.user);
    },
  });
  
  // Logout function
  const logout = useCallback(() => {
    clearAuthToken();
    queryClient.setQueryData(authKeys.me, null);
    // Clear all other cached queries
    queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== authKeys.me[0] });
  }, [queryClient]);
  
  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: (data: Partial<RegisterData>) => authApi.updateProfile(data),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.me, data.user);
    },
  });
  
  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: ({ currentPassword, newPassword }: { currentPassword: string; newPassword: string }) => 
      authApi.changePassword(currentPassword, newPassword),
  });
  
  return {
    ...authState,
    login: loginMutation.mutate,
    loginAsync: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,
    
    register: registerMutation.mutate,
    registerAsync: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error,
    
    logout,
    
    updateProfile: updateProfileMutation.mutate,
    isUpdatingProfile: updateProfileMutation.isPending,
    
    changePassword: changePasswordMutation.mutate,
    isChangingPassword: changePasswordMutation.isPending,
    changePasswordError: changePasswordMutation.error,
  };
}

/**
 * Hook to check if user has specific role
 */
export function useRequireRole(requiredRole: string) {
  const { isAuthenticated, user, isLoading } = useAuth();
  
  return {
    isAuthorized: isAuthenticated && user?.role === requiredRole,
    isLoading,
    user,
  };
}

/**
 * Hook to check if user is admin
 */
export function useRequireAdmin() {
  return useRequireRole('admin');
}
