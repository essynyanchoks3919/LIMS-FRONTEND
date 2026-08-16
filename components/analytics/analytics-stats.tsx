'use client';

import React from 'react';

interface AnalyticsStatsProps {
  stats: {
    totalValuation: number;
    itemsConsumed: number;
    stockoutIncidents: number;
    hazmatItems: number;
  };
}

export default function AnalyticsStats({ stats }: AnalyticsStatsProps) {
  const statCards = [
    {
      label: 'Inventory Valuation',
      value: `KES ${(stats.totalValuation / 1000000).toFixed(1)}M`,
      change: '↑ 8% vs last quarter',
      color: 'text-primary',
    },
    {
      label: 'Items Consumed (Month)',
      value: stats.itemsConsumed,
      change: 'Across all faculties',
      color: 'text-secondary',
    },
    {
      label: 'Stockout Incidents',
      value: stats.stockoutIncidents,
      change: '↓ 2 vs last month',
      color: 'text-red-600',
    },
    {
      label: 'HazMat Items Tracked',
      value: stats.hazmatItems,
      change: 'With SDS compliance',
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {statCards.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow"
        >
          <p className="text-xs font-medium text-gray-500 uppercase mb-2">
            {stat.label}
          </p>
          <p className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
          <p className="text-xs text-gray-600">{stat.change}</p>
        </div>
      ))}
    </div>
  );
}