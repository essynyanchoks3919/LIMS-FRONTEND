import { useQuery, useMutation, useInfiniteQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { InventoryItem, ItemCategory, Faculty } from '../types';

export const useInventory = () => {
  const getAllItems = () =>
    useQuery({
      queryKey: ['inventory', 'all'],
      queryFn: () => apiClient.get<InventoryItem[]>('/inventory'),
    });

  const getItemById = (id: string) =>
    useQuery({
      queryKey: ['inventory', id],
      queryFn: () => apiClient.get<InventoryItem>(`/inventory/${id}`),
      enabled: !!id,
    });

  const searchItems = (term: string) =>
    useQuery({
      queryKey: ['inventory', 'search', term],
      queryFn: () => apiClient.get<InventoryItem[]>(`/inventory/search?term=${term}`),
      enabled: term.length > 0,
    });

  const getByCategory = (category: ItemCategory) =>
    useQuery({
      queryKey: ['inventory', 'category', category],
      queryFn: () => apiClient.get<InventoryItem[]>(`/inventory/category/${category}`),
    });

  const getByFaculty = (faculty: Faculty) =>
    useQuery({
      queryKey: ['inventory', 'faculty', faculty],
      queryFn: () => apiClient.get<InventoryItem[]>(`/inventory/faculty/${faculty}`),
    });

  const getLowStockItems = () =>
    useQuery({
      queryKey: ['inventory', 'low-stock'],
      queryFn: () => apiClient.get<InventoryItem[]>('/inventory/low-stock'),
    });

  const getOutOfStockItems = () =>
    useQuery({
      queryKey: ['inventory', 'out-of-stock'],
      queryFn: () => apiClient.get<InventoryItem[]>('/inventory/out-of-stock'),
    });

  const getExpiringItems = (days: number = 30) =>
    useQuery({
      queryKey: ['inventory', 'expiring', days],
      queryFn: () => apiClient.get<InventoryItem[]>(`/inventory/expiring?days=${days}`),
    });

  const createItemMutation = useMutation({
    mutationFn: (data: Partial<InventoryItem>) =>
      apiClient.post<InventoryItem>('/inventory', data),
  });

  const updateItemMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InventoryItem> }) =>
      apiClient.put<InventoryItem>(`/inventory/${id}`, data),
  });

  const deleteItemMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/inventory/${id}`),
  });

  const updateStockMutation = useMutation({
    mutationFn: ({ id, quantity, operation }: { id: string; quantity: number; operation: 'add' | 'subtract' }) =>
      apiClient.post(`/inventory/${id}/stock/${operation}?quantity=${quantity}`),
  });

  return {
    getAllItems,
    getItemById,
    searchItems,
    getByCategory,
    getByFaculty,
    getLowStockItems,
    getOutOfStockItems,
    getExpiringItems,
    createItemMutation,
    updateItemMutation,
    deleteItemMutation,
    updateStockMutation,
  };
};