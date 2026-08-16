import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { ProcurementOrder } from '../types';

export interface CreateProcurementOrderRequest {
  vendorName: string;
  itemsDescription: string;
  totalAmount: number;
  expectedDeliveryDate?: string;
}

export interface UpdateProcurementOrderRequest {
  vendorName: string;
  itemsDescription: string;
  totalAmount: number;
  status?: string;
  expectedDeliveryDate?: string;
  actualDeliveryDate?: string;
}

export const useProcurement = () => {
  const queryClient = useQueryClient();

  /**
   * Get all procurement orders
   */
  const getAllOrders = () =>
    useQuery({
      queryKey: ['procurement', 'all'],
      queryFn: () =>
        apiClient.get<ProcurementOrder[]>('/procurement'),
    });

  /**
   * Get procurement order by ID
   */
  const getOrderById = (id: string) =>
    useQuery({
      queryKey: ['procurement', id],
      queryFn: () =>
        apiClient.get<ProcurementOrder>(
          `/procurement/${id}`
        ),
      enabled: !!id,
    });

  /**
   * Get procurement orders by status
   */
  const getByStatus = (status: string) =>
    useQuery({
      queryKey: ['procurement', 'status', status],
      queryFn: () =>
        apiClient.get<ProcurementOrder[]>(
          `/procurement/status/${status}`
        ),
      enabled: !!status,
    });

  /**
   * Create procurement order
   */
  const createOrderMutation = useMutation({
    mutationFn: (
      data: CreateProcurementOrderRequest
    ) =>
      apiClient.post<ProcurementOrder>(
        '/procurement',
        data
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['procurement'],
      });
    },
  });

  /**
   * Update procurement order
   */
  const updateOrderMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateProcurementOrderRequest;
    }) =>
      apiClient.put<ProcurementOrder>(
        `/procurement/${id}`,
        data
      ),

    onSuccess: (updatedOrder) => {
      // Refresh all procurement orders
      queryClient.invalidateQueries({
        queryKey: ['procurement', 'all'],
      });

      // Refresh individual order
      queryClient.invalidateQueries({
        queryKey: ['procurement', updatedOrder.id],
      });

      // Refresh status-specific queries
      queryClient.invalidateQueries({
        queryKey: ['procurement', 'status'],
      });
    },
  });

  return {
    getAllOrders,
    getOrderById,
    getByStatus,
    createOrderMutation,
    updateOrderMutation,
  };
};