'use client';

import React from 'react';

import { useDashboard } from '@/lib/hooks/useDashboard';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

import StatCard from '@/components/dashboard/stat-card';
import InventoryHealth from '@/components/dashboard/inventory-health';
import InventoryBreakdown from '@/components/dashboard/inventory-breakdown';
import ActiveAlerts from '@/components/dashboard/active-alerts';
import RecentRequests from '@/components/dashboard/recent-requests';

export default function DashboardPage() {

  const { getDashboardStats } = useDashboard();

  const statsQuery = getDashboardStats();

  if (statsQuery.isLoading) {

    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner className="h-12 w-12 text-teal-500" />
      </div>
    );

  }

  if (statsQuery.isError || !statsQuery.data) {

    return (
      <div className="h-screen flex flex-col items-center justify-center bg-neutral-lighter p-6">

        <div className="card-base p-6 text-center max-w-md bg-white shadow-md rounded-lg border border-gray-200">

          <p className="text-xl text-red-500 font-bold mb-2">
            Backend Connection Failed
          </p>

          <p className="text-sm text-gray-600 mb-4">
            The dashboard could not retrieve statistics from the backend.
            Please ensure the backend server is running.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-teal-500 text-white rounded-md text-sm font-medium hover:bg-teal-600 transition-colors cursor-pointer"
          >
            Retry Connection
          </button>

        </div>

      </div>
    );

  }

  const stats = statsQuery.data;

  return (

    <div className="p-6 space-y-6 bg-neutral-lighter min-h-screen">

      {/* =====================================================
          MAIN STATISTICS
      ====================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          label="Total Assets"
          value={stats.totalAssets ?? 0}
          icon="◈"
          color="teal"
          trend="All inventory items"
        />

        <StatCard
          label="Active Alerts"
          value={stats.activeAlerts ?? 0}
          icon="⚠"
          color="coral"
          trend="Unresolved alerts"
        />

        <StatCard
          label="Open Requests"
          value={stats.openRequests ?? 0}
          icon="◷"
          color="gold"
          trend="Awaiting approval"
        />

        <StatCard
          label="Items Expiring"
          value={stats.itemsExpiring ?? 0}
          icon="⬡"
          color="gold"
          trend="Within 30 days"
        />

      </div>


      {/* =====================================================
          INVENTORY HEALTH
      ====================================================== */}

      <InventoryHealth stats={stats} />


      {/* =====================================================
          INVENTORY DISTRIBUTION + ALERTS
      ====================================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2">
          <InventoryBreakdown stats={stats} />
        </div>

        <ActiveAlerts />

      </div>


      {/* =====================================================
          RECENT REQUESTS
      ====================================================== */}

      <RecentRequests />

    </div>

  );
}