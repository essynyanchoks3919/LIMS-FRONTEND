'use client';

import React, { useState } from 'react';
import { useRequests } from '@/lib/hooks/useRequests';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import RequestsTable from '@/components/requests/requests-table';
import RequestFilters from '@/components/requests/request-filters';

export default function RequestsPage() {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const { getAllRequests } = useRequests();
  const requestsQuery = getAllRequests();

  const filteredRequests = (requestsQuery.data || []).filter((request) => {
    if (filterStatus === 'all') return true;
    return request.status === filterStatus;
  });

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-neutral-dark">Item Requests</h1>
          <Link href="/requests/create">
            <Button className="btn-primary">+ New Request</Button>
          </Link>
        </div>
        <p className="text-gray-600">
          Manage and track all laboratory item requests and approvals
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Total Requests</p>
          <p className="text-2xl font-bold text-neutral-dark mt-1">
            {requestsQuery.data?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Pending</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">
            {requestsQuery.data?.filter((r) => r.status === 'PENDING').length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Approved</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {requestsQuery.data?.filter((r) => r.status === 'APPROVED').length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Rejected</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {requestsQuery.data?.filter((r) => r.status === 'REJECTED').length || 0}
          </p>
        </div>
      </div>

      {/* Filters */}
      <RequestFilters
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
      />

      {/* Table */}
      {requestsQuery.isLoading ? (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-primary" />
        </div>
      ) : (
        <RequestsTable requests={filteredRequests} />
      )}
    </div>
  );
}