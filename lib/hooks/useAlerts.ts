import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { Alert, AlertType } from '../types';

export const useAlerts = () => {
  const getUnresolvedAlerts = () =>
    useQuery({
      queryKey: ['alerts', 'unresolved'],
      queryFn: () => apiClient.get<Alert[]>('/alerts'),
      refetchInterval: 30000, // Refetch every 30 seconds
    });

  const getByType = (type: AlertType) =>
    useQuery({
      queryKey: ['alerts', 'type', type],
      queryFn: () => apiClient.get<Alert[]>(`/alerts/type/${type}`),
    });

  const resolveAlertMutation = useMutation({
    mutationFn: (id: string) => apiClient.put(`/alerts/${id}/resolve`),
  });

  return {
    getUnresolvedAlerts,
    getByType,
    resolveAlertMutation,
  };
};