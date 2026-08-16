'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

interface RequestFiltersProps {
  filterStatus: string;
  onFilterChange: (status: string) => void;
}

export default function RequestFilters({
  filterStatus,
  onFilterChange,
}: RequestFiltersProps) {
  const statuses = [
    { value: 'all', label: 'All Requests', color: 'bg-gray-100 text-gray-800' },
    { value: 'PENDING', label: 'Pending', color: 'bg-blue-100 text-blue-800' },
    { value: 'APPROVED', label: 'Approved', color: 'bg-green-100 text-green-800' },
    { value: 'REJECTED', label: 'Rejected', color: 'bg-red-100 text-red-800' },
    { value: 'CANCELLED', label: 'Cancelled', color: 'bg-gray-100 text-gray-800' },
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
                ? `${status.color} border-2 border-current`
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