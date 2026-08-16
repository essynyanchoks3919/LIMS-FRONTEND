import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import {
  Equipment,
  CreateEquipmentRequest,
  UpdateEquipmentRequest,
} from '../types';

export const useEquipment = () => {
  const queryClient = useQueryClient();

  /**
   * Get all equipment
   * GET /api/v1/equipment
   */
  const getAllEquipment = () =>
    useQuery({
      queryKey: ['equipment', 'all'],
      queryFn: () => apiClient.get<Equipment[]>('/equipment'),
    });

  /**
   * Get equipment by database ID
   * GET /api/v1/equipment/{id}
   */
  const getEquipmentById = (id: string) =>
    useQuery({
      queryKey: ['equipment', id],
      queryFn: () => apiClient.get<Equipment>(`/equipment/${id}`),
      enabled: !!id,
    });

  /**
   * Get equipment by item ID
   * GET /api/v1/equipment/item/{itemId}
   */
  const getEquipmentByItemId = (itemId: string) =>
    useQuery({
      queryKey: ['equipment', 'item', itemId],
      queryFn: () =>
        apiClient.get<Equipment>(
          `/equipment/item/${encodeURIComponent(itemId)}`
        ),
      enabled: !!itemId,
    });

  /**
   * Search equipment
   * GET /api/v1/equipment/search?term=...
   */
  const searchEquipment = (term: string) =>
    useQuery({
      queryKey: ['equipment', 'search', term],
      queryFn: () =>
        apiClient.get<Equipment[]>(
          `/equipment/search?term=${encodeURIComponent(term)}`
        ),
      enabled: term.trim().length > 0,
    });

  /**
   * Get equipment by faculty
   * GET /api/v1/equipment/faculty/{faculty}
   */
  const getEquipmentByFaculty = (faculty: string) =>
    useQuery({
      queryKey: ['equipment', 'faculty', faculty],
      queryFn: () =>
        apiClient.get<Equipment[]>(
          `/equipment/faculty/${encodeURIComponent(faculty)}`
        ),
      enabled: !!faculty && faculty !== 'All',
    });

  /**
   * Get equipment requiring maintenance
   * GET /api/v1/equipment/maintenance
   */
  const getMaintenanceEquipment = () =>
    useQuery({
      queryKey: ['equipment', 'maintenance'],
      queryFn: () =>
        apiClient.get<Equipment[]>('/equipment/maintenance'),
    });

  /**
   * Get equipment with overdue calibration
   * GET /api/v1/equipment/calibration-overdue
   */
  const getCalibrationOverdueEquipment = () =>
    useQuery({
      queryKey: ['equipment', 'calibration-overdue'],
      queryFn: () =>
        apiClient.get<Equipment[]>(
          '/equipment/calibration-overdue'
        ),
    });

  /**
   * Get equipment that has never been calibrated
   * GET /api/v1/equipment/never-calibrated
   */
  const getNeverCalibratedEquipment = () =>
    useQuery({
      queryKey: ['equipment', 'never-calibrated'],
      queryFn: () =>
        apiClient.get<Equipment[]>(
          '/equipment/never-calibrated'
        ),
    });

  /**
   * Create equipment
   * POST /api/v1/equipment
   */
  const createEquipmentMutation = useMutation({
    mutationFn: (data: CreateEquipmentRequest) =>
      apiClient.post<Equipment>('/equipment', data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['equipment'],
      });
    },
  });

  /**
   * Update equipment
   * PUT /api/v1/equipment/{id}
   */
  const updateEquipmentMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateEquipmentRequest;
    }) =>
      apiClient.put<Equipment>(
        `/equipment/${id}`,
        data
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['equipment'],
      });

      queryClient.invalidateQueries({
        queryKey: ['equipment', variables.id],
      });
    },
  });

  /**
   * Delete equipment
   * DELETE /api/v1/equipment/{id}
   */
  const deleteEquipmentMutation = useMutation({
    mutationFn: (id: string) =>
      apiClient.delete(`/equipment/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['equipment'],
      });
    },
  });

  /**
   * Mark equipment as serviceable
   * PATCH /api/v1/equipment/{id}/serviceable
   */
  const markAsServiceableMutation = useMutation({
    mutationFn: (id: string) =>
      apiClient.patch<Equipment>(
        `/equipment/${id}/serviceable`
      ),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ['equipment'],
      });

      queryClient.invalidateQueries({
        queryKey: ['equipment', id],
      });
    },
  });

  /**
   * Mark equipment as requiring maintenance
   * PATCH /api/v1/equipment/{id}/maintenance
   */
  const markAsMaintenanceMutation = useMutation({
    mutationFn: (id: string) =>
      apiClient.patch<Equipment>(
        `/equipment/${id}/maintenance`
      ),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ['equipment'],
      });

      queryClient.invalidateQueries({
        queryKey: ['equipment', id],
      });
    },
  });

  /**
   * Record equipment calibration
   * PATCH /api/v1/equipment/{id}/calibration?date=...
   */
  const recordCalibrationMutation = useMutation({
    mutationFn: ({
      id,
      date,
    }: {
      id: string;
      date: string;
    }) =>
      apiClient.patch<Equipment>(
        `/equipment/${id}/calibration?date=${encodeURIComponent(date)}`
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['equipment'],
      });

      queryClient.invalidateQueries({
        queryKey: ['equipment', variables.id],
      });
    },
  });

  return {
    getAllEquipment,
    getEquipmentById,
    getEquipmentByItemId,
    searchEquipment,
    getEquipmentByFaculty,
    getMaintenanceEquipment,
    getCalibrationOverdueEquipment,
    getNeverCalibratedEquipment,

    createEquipmentMutation,
    updateEquipmentMutation,
    deleteEquipmentMutation,

    markAsServiceableMutation,
    markAsMaintenanceMutation,
    recordCalibrationMutation,
  };
};

