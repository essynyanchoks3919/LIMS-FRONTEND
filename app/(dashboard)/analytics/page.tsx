'use client';

import React from 'react';
import { useInventory } from '@/lib/hooks/useInventory';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import AnalyticsHeader from '@/components/analytics/analytics-header';
import AnalyticsStats from '@/components/analytics/analytics-stats';
import UsageChart from '@/components/analytics/usage-chart';
import FacultyBreakdown from '@/components/analytics/faculty-breakdown';
import StockHealthReport from '@/components/analytics/stock-health-report';
import HazmatReport from '@/components/analytics/hazmat-report';

export default function AnalyticsPage() {
  const { getAllItems } = useInventory();
  const itemsQuery = getAllItems();

  if (itemsQuery.isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingSpinner className="h-12 w-12 text-primary" />
      </div>
    );
  }

  const items = itemsQuery.data || [];

  const stats = {
    totalValuation: items.reduce((sum, item) => sum + (item.currentStock * 1000), 0),
    itemsConsumed: Math.floor(Math.random() * 500),
    stockoutIncidents: items.filter((i) => i.currentStock === 0).length,
    hazmatItems: items.filter((i) => i.hazardClass && i.hazardClass !== 'NONE').length,
  };

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      {/* Header */}
      <AnalyticsHeader />

      {/* Stats */}
      <AnalyticsStats stats={stats} />

      {/* Usage Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <UsageChart />
        <FacultyBreakdown items={items} />
      </div>

      {/* Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StockHealthReport items={items} />
        <HazmatReport items={items} />
      </div>
    </div>
  );
}