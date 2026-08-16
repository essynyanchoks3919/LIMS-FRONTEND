import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { apiClient } from '../api/client';

import {
  InventoryRequest,
  RequestStatus,
  CreateInventoryRequest,
} from '../types';

export const useRequests = () => {
  const queryClient = useQueryClient();

  /*
   * ============================================================
   * GET ALL REQUESTS
   * ============================================================
   */

  const getAllRequests = () =>
    useQuery({
      queryKey: ['requests', 'all'],
      queryFn: () =>
        apiClient.get<InventoryRequest[]>('/requests'),
    });

  /*
   * ============================================================
   * GET REQUEST BY ID
   * ============================================================
   */

  const getRequestById = (id: string) =>
    useQuery({
      queryKey: ['requests', id],
      queryFn: () =>
        apiClient.get<InventoryRequest>(`/requests/${id}`),
      enabled: !!id,
    });

  /*
   * ============================================================
   * GET REQUESTS BY STATUS
   * ============================================================
   */

  const getByStatus = (status: RequestStatus) =>
    useQuery({
      queryKey: ['requests', 'status', status],
      queryFn: () =>
        apiClient.get<InventoryRequest[]>(
          `/requests/status/${status}`
        ),
      enabled: !!status,
    });

  /*
   * ============================================================
   * GET REQUESTS BY USER
   * ============================================================
   */

  const getByUser = (userId: string) =>
    useQuery({
      queryKey: ['requests', 'user', userId],
      queryFn: () =>
        apiClient.get<InventoryRequest[]>(
          `/requests/user/${userId}`
        ),
      enabled: !!userId,
    });

  /*
   * ============================================================
   * CREATE REQUEST
   * ============================================================
   */

  const createRequestMutation = useMutation({
    mutationFn: (data: CreateInventoryRequest) =>
      apiClient.post<InventoryRequest>('/requests', data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['requests'],
      });
    },
  });

  /*
   * ============================================================
   * APPROVE REQUEST
   * ============================================================
   */

  const approveRequestMutation = useMutation({
    mutationFn: (id: string) =>
      apiClient.put<InventoryRequest>(
        `/requests/${id}/approve`
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['requests'],
      });
    },
  });

  /*
   * ============================================================
   * REJECT REQUEST
   * ============================================================
   */

  const rejectRequestMutation = useMutation({
    mutationFn: ({
      id,
      reason,
    }: {
      id: string;
      reason: string;
    }) =>
      apiClient.put<InventoryRequest>(
        `/requests/${id}/reject?reason=${encodeURIComponent(reason)}`
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['requests'],
      });
    },
  });

  return {
    getAllRequests,
    getRequestById,
    getByStatus,
    getByUser,
    createRequestMutation,
    approveRequestMutation,
    rejectRequestMutation,
  };
};