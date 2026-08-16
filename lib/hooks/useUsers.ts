import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { User } from '../types';

// Hook 1: Fetch all users
export const useUsers = () => {
  return useQuery({
    queryKey: ['users', 'all'],
    queryFn: () => apiClient.get<User[]>('/users'),
  });
};

// Hook 2: Fetch a single user by ID
export const useUser = (id: string) => {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => apiClient.get<User>(`/users/${id}`),
    enabled: !!id,
  });
};
