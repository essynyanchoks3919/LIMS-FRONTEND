'use client';

import React from 'react';
import { useRequests } from '@/lib/hooks/useRequests';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Link from 'next/link';

export default function RecentRequests() {
  const { getAllRequests } = useRequests();
  const requestsQuery = getAllRequests();

  return (
    <div className="card-base p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-neutral-dark">Recent Requests</h3>
        <Link
          href="/requests"
          className="text-sm text-teal-600 hover:text-teal-700 font-medium"
        >
          View all →
        </Link>
      </div>

      {requestsQuery.isLoading ? (
        <LoadingSpinner className="h-6 w-6 mx-auto" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {requestsQuery.data?.slice(0, 3).map((request) => (
            <div
              key={request.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-mono bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  {request.requestId}
                </span>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    request.status === 'APPROVED'
                      ? 'bg-green-100 text-green-700'
                      : request.status === 'PENDING'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {request.status}
                </span>
              </div>
              <p className="font-medium text-neutral-dark text-sm mb-2">
                {request.itemName}
              </p>
              <p className="text-xs text-gray-600">{request.requestorName}</p>
              <p className="text-xs text-gray-500 mt-1">Qty: {request.quantity}</p>
            </div>
          )) || <p className="text-gray-500">No requests</p>}
        </div>
      )}
    </div>
  );
}