// src/lib/hooks/useDashboard.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { DashboardStats } from '../types';

export const useDashboard = () => {
  const getDashboardStats = () =>
    useQuery({
      queryKey: ['dashboard', 'stats'],
      queryFn: async () => {
        // Path is '/dashboard/stats' relative to API_URL ('http://localhost:8080/api')
        // The backend returns raw DashboardStatsDTO directly
        return apiClient.get<DashboardStats>('/dashboard/stats');
      },
      refetchInterval: 60000, // Refetch every minute
    });

  return {
    getDashboardStats,
  };
};