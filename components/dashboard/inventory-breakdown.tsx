'use client';

import React from 'react';
import { DashboardStats } from '@/lib/types';

interface InventoryBreakdownProps {
  stats: DashboardStats;
}

export default function InventoryBreakdown({
  stats,
}: InventoryBreakdownProps) {

  const getPercentage = (value: number, total: number) => {
    if (!total || total <= 0) {
      return 0;
    }

    return Math.round((value / total) * 100);
  };

  const faculties = [
    {
      name: 'Health Sciences',
      count: stats.healthSciencesItems ?? 0,
      bar: 'bg-teal-500',
    },
    {
      name: 'Engineering',
      count: stats.engineeringItems ?? 0,
      bar: 'bg-gold-500',
    },
    {
      name: 'Education',
      count: stats.educationItems ?? 0,
      bar: 'bg-coral-500',
    },
  ];

  const categories = [
    {
      label: 'Chemicals',
      value: stats.chemicalItems ?? 0,
      color: 'text-coral-600',
    },
    {
      label: 'Equipment',
      value: stats.equipmentItems ?? 0,
      color: 'text-teal-600',
    },
    {
      label: 'Reagents',
      value: stats.reagentItems ?? 0,
      color: 'text-gold-600',
    },
    {
      label: 'Consumables',
      value: stats.consumableItems ?? 0,
      color: 'text-blue-600',
    },
    {
      label: 'Biological',
      value: stats.biologicalItems ?? 0,
      color: 'text-purple-600',
    },
  ];

  const facultyTotal = faculties.reduce(
    (sum, faculty) => sum + faculty.count,
    0
  );

  const categoryTotal = categories.reduce(
    (sum, category) => sum + category.value,
    0
  );

  return (
    <div className="card-base p-6">

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-dark">
          Inventory Distribution
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Distribution of laboratory assets by faculty and category
        </p>
      </div>

      <div className="space-y-8">

        {/* Faculty Breakdown */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-gray-700">
              By Faculty
            </h4>

            <span className="text-xs text-gray-500">
              {facultyTotal} total items
            </span>
          </div>

          <div className="space-y-4">
            {faculties.map((faculty) => {
              const percentage = getPercentage(
                faculty.count,
                facultyTotal
              );

              return (
                <div key={faculty.name}>

                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-neutral-dark font-medium">
                      {faculty.name}
                    </span>

                    <span className="text-xs text-gray-500">
                      {faculty.count} items · {percentage}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">

                    <div
                      className={`h-full ${faculty.bar} rounded-full transition-all duration-500`}
                      style={{
                        width: `${percentage}%`,
                      }}
                    />

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div>

          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-gray-700">
              By Category
            </h4>

            <span className="text-xs text-gray-500">
              {categoryTotal} total items
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

            {categories.map((category) => (
              <div
                key={category.label}
                className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100 hover:shadow-sm transition-shadow"
              >
                <p
                  className={`text-2xl font-bold ${category.color} mb-1`}
                >
                  {category.value}
                </p>

                <p className="text-xs text-gray-600">
                  {category.label}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}