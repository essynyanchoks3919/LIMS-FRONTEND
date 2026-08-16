'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

interface ProcurementFiltersProps {
  filterStatus: string;
  onFilterChange: (status: string) => void;
}

export default function ProcurementFilters({
  filterStatus,
  onFilterChange,
}: ProcurementFiltersProps) {
  const statuses = [
    { value: 'all', label: 'All Orders' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'APPROVED', label: 'Approved' },
    { value: 'DELIVERED', label: 'Delivered' },
    { value: 'CANCELLED', label: 'Cancelled' },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <p className="text-sm font-medium text-neutral-dark mb-3">Filter by Status:</p>
      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => (
          <Button
            key={status.value}
            onClick={() => onFilterChange(status.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === status.value
                ? 'bg-primary text-white border-2 border-primary'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {status.label}
          </Button>
        ))}
      </div>
    </div>
  );
}