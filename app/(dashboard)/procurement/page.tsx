'use client';

import React, { useState } from 'react';
import { useProcurement } from '@/lib/hooks/useProcurement';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import ProcurementTable from '@/components/procurement/procurement-table';
import ProcurementFilters from '@/components/procurement/procurement-filters';

export default function ProcurementPage() {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const { getAllOrders } = useProcurement();
  const ordersQuery = getAllOrders();

  const filteredOrders = (ordersQuery.data || []).filter((order) => {
    if (filterStatus === 'all') return true;
    return order.status === filterStatus;
  });

  const totalSpend = (ordersQuery.data || []).reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );
  const pendingSpend = filteredOrders
    .filter((o) => o.status === 'PENDING')
    .reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-neutral-dark">Procurement</h1>
          <Link href="/procurement/create">
            <Button className="btn-primary">+ Create Order</Button>
          </Link>
        </div>
        <p className="text-gray-600">
          Manage purchase orders and track vendor deliveries
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Total Orders</p>
          <p className="text-2xl font-bold text-neutral-dark mt-1">
            {ordersQuery.data?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Total Spend</p>
          <p className="text-2xl font-bold text-secondary mt-1">
            KES {totalSpend.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Pending Approval</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">
            {ordersQuery.data?.filter((o) => o.status === 'PENDING').length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Delivered</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {ordersQuery.data?.filter((o) => o.status === 'DELIVERED').length || 0}
          </p>
        </div>
      </div>

      {/* Filters */}
      <ProcurementFilters
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
      />

      {/* Table */}
      {ordersQuery.isLoading ? (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-primary" />
        </div>
      ) : (
        <ProcurementTable orders={filteredOrders} />
      )}
    </div>
  );
}