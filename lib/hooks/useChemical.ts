import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import {
  Chemical,
  CreateChemicalRequest,
  UpdateChemicalRequest,
} from '../types';

export const useChemical = () => {
  const queryClient = useQueryClient();

  /**
   * Get all chemicals
   * GET /api/v1/chemicals
   */
  const getAllChemicals = () =>
    useQuery({
      queryKey: ['chemicals', 'all'],
      queryFn: () =>
        apiClient.get<Chemical[]>('/chemicals'),
    });

  /**
   * Get chemical by database ID
   * GET /api/v1/chemicals/{id}
   */
  const getChemicalById = (id: string) =>
    useQuery({
      queryKey: ['chemicals', id],
      queryFn: () =>
        apiClient.get<Chemical>(`/chemicals/${id}`),
      enabled: !!id,
    });

  /**
   * Get chemical by item ID
   * GET /api/v1/chemicals/item/{itemId}
   */
  const getChemicalByItemId = (itemId: string) =>
    useQuery({
      queryKey: ['chemicals', 'item', itemId],
      queryFn: () =>
        apiClient.get<Chemical>(
          `/chemicals/item/${encodeURIComponent(itemId)}`
        ),
      enabled: !!itemId,
    });

  /**
   * Search chemicals
   * GET /api/v1/chemicals/search?term=...
   */
  const searchChemicals = (term: string) =>
    useQuery({
      queryKey: ['chemicals', 'search', term],
      queryFn: () =>
        apiClient.get<Chemical[]>(
          `/chemicals/search?term=${encodeURIComponent(term)}`
        ),
      enabled: term.trim().length > 0,
    });

  /**
   * Get chemicals by faculty
   * GET /api/v1/chemicals/faculty/{faculty}
   */
  const getChemicalsByFaculty = (faculty: string) =>
    useQuery({
      queryKey: ['chemicals', 'faculty', faculty],
      queryFn: () =>
        apiClient.get<Chemical[]>(
          `/chemicals/faculty/${encodeURIComponent(faculty)}`
        ),
      enabled: !!faculty && faculty !== 'All',
    });

  /**
   * Get chemicals by hazard class
   * GET /api/v1/chemicals/hazard/{hazardClass}
   */
  const getChemicalsByHazardClass = (hazardClass: string) =>
    useQuery({
      queryKey: ['chemicals', 'hazard', hazardClass],
      queryFn: () =>
        apiClient.get<Chemical[]>(
          `/chemicals/hazard/${encodeURIComponent(hazardClass)}`
        ),
      enabled: !!hazardClass && hazardClass !== 'All',
    });

  /**
   * Get low-stock chemicals
   * GET /api/v1/chemicals/low-stock
   */
  const getLowStockChemicals = () =>
    useQuery({
      queryKey: ['chemicals', 'low-stock'],
      queryFn: () =>
        apiClient.get<Chemical[]>('/chemicals/low-stock'),
    });

  /**
   * Get out-of-stock chemicals
   * GET /api/v1/chemicals/out-of-stock
   */
  const getOutOfStockChemicals = () =>
    useQuery({
      queryKey: ['chemicals', 'out-of-stock'],
      queryFn: () =>
        apiClient.get<Chemical[]>('/chemicals/out-of-stock'),
    });

  /**
   * Get chemicals approaching expiry
   * GET /api/v1/chemicals/expiring?days=30
   */
  const getExpiringChemicals = (days: number = 30) =>
    useQuery({
      queryKey: ['chemicals', 'expiring', days],
      queryFn: () =>
        apiClient.get<Chemical[]>(
          `/chemicals/expiring?days=${days}`
        ),
    });

  /**
   * Create chemical
   * POST /api/v1/chemicals
   */
  const createChemicalMutation = useMutation({
    mutationFn: (data: CreateChemicalRequest) =>
      apiClient.post<Chemical>('/chemicals', data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['chemicals'],
      });
    },
  });

  /**
   * Update chemical
   * PUT /api/v1/chemicals/{id}
   */
  const updateChemicalMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateChemicalRequest;
    }) =>
      apiClient.put<Chemical>(
        `/chemicals/${id}`,
        data
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['chemicals'],
      });

      queryClient.invalidateQueries({
        queryKey: ['chemicals', variables.id],
      });
    },
  });

  /**
   * Delete chemical
   * DELETE /api/v1/chemicals/{id}
   */
  const deleteChemicalMutation = useMutation({
    mutationFn: (id: string) =>
      apiClient.delete(`/chemicals/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['chemicals'],
      });
    },
  });

  /**
   * Update chemical stock
   * POST /api/v1/chemicals/{id}/stock/{operation}?quantity=...
   */
  const updateStockMutation = useMutation({
    mutationFn: ({
      id,
      operation,
      quantity,
    }: {
      id: string;
      operation: string;
      quantity: number;
    }) =>
      apiClient.post<Chemical>(
        `/chemicals/${id}/stock/${encodeURIComponent(
          operation
        )}?quantity=${quantity}`
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['chemicals'],
      });

      queryClient.invalidateQueries({
        queryKey: ['chemicals', variables.id],
      });
    },
  });

  return {
    getAllChemicals,
    getChemicalById,
    getChemicalByItemId,
    searchChemicals,
    getChemicalsByFaculty,
    getChemicalsByHazardClass,
    getLowStockChemicals,
    getOutOfStockChemicals,
    getExpiringChemicals,

    createChemicalMutation,
    updateChemicalMutation,
    deleteChemicalMutation,
    updateStockMutation,
  };
};
