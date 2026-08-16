'use client';

import React from 'react';
import { DashboardStats } from '@/lib/types';

interface InventoryHealthProps {
  stats: DashboardStats;
}

export default function InventoryHealth({
  stats,
}: InventoryHealthProps) {

  const healthItems = [
    {
      label: 'In Stock',
      value: stats.inStockItems ?? 0,
      icon: '🟢',
      description: 'Healthy stock levels',
      bg: 'bg-green-50',
      border: 'border-green-200',
      valueColor: 'text-green-600',
    },
    {
      label: 'Low Stock',
      value: stats.lowStockItems ?? 0,
      icon: '🟡',
      description: 'Needs restocking',
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      valueColor: 'text-yellow-600',
    },
    {
      label: 'Out of Stock',
      value: stats.outOfStockItems ?? 0,
      icon: '🔴',
      description: 'Requires immediate action',
      bg: 'bg-red-50',
      border: 'border-red-200',
      valueColor: 'text-red-600',
    },
    {
      label: 'Expiring Soon',
      value: stats.expiringSoonItems ?? 0,
      icon: '🟠',
      description: 'Within 30 days',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      valueColor: 'text-orange-600',
    },
    {
      label: 'Maintenance',
      value: stats.maintenanceItems ?? 0,
      icon: '🔧',
      description: 'Under maintenance',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      valueColor: 'text-blue-600',
    },
  ];

  return (
    <div className="card-base p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-dark">
          Inventory Health
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Current status of laboratory inventory
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {healthItems.map((item) => (
          <div
            key={item.label}
            className={`${item.bg} ${item.border} border rounded-xl p-4 transition-all hover:shadow-md`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">
                {item.icon}
              </span>

              <span
                className={`text-2xl font-bold ${item.valueColor}`}
              >
                {item.value}
              </span>
            </div>

            <p className="text-sm font-semibold text-neutral-dark">
              {item.label}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}