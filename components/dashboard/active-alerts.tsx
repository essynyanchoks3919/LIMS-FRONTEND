'use client';

import React from 'react';
import { useAlerts } from '@/lib/hooks/useAlerts';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function ActiveAlerts() {
  const { getUnresolvedAlerts } = useAlerts();

  const alertsQuery = getUnresolvedAlerts();
  const alerts = alertsQuery.data ?? [];

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'DANGER':
        return '🔴';

      case 'WARNING':
        return '🟡';

      case 'INFO':
        return '🔵';

      default:
        return '🔵';
    }
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'DANGER':
        return 'bg-red-50 border-red-200';

      case 'WARNING':
        return 'bg-yellow-50 border-yellow-200';

      case 'INFO':
        return 'bg-blue-50 border-blue-200';

      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'LOW_STOCK':
        return 'Low Stock';

      case 'OUT_OF_STOCK':
        return 'Out of Stock';

      case 'EXPIRY':
        return 'Expiry';

      case 'MAINTENANCE':
        return 'Maintenance';

      case 'HAZMAT_WARNING':
        return 'Hazard Warning';

      default:
        return type.replace(/_/g, ' ');
    }
  };

  const formatDate = (date?: string) => {
    if (!date) {
      return 'Unknown time';
    }

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return date;
    }

    return parsed.toLocaleString();
  };

  return (
    <div className="card-base p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-neutral-dark">
            Active Alerts
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Unresolved inventory alerts
          </p>
        </div>

        <div
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            alerts.length > 0
              ? 'bg-red-50 text-red-600'
              : 'bg-green-50 text-green-600'
          }`}
        >
          {alerts.length} active
        </div>
      </div>

      {/* Loading */}
      {alertsQuery.isLoading && (
        <div className="flex justify-center py-10">
          <LoadingSpinner className="h-7 w-7" />
        </div>
      )}

      {/* Error */}
      {alertsQuery.isError && (
        <div className="text-center py-10">
          <div className="text-3xl mb-3">⚠️</div>

          <p className="text-sm font-semibold text-red-600">
            Unable to load alerts
          </p>

          <p className="text-xs text-gray-500 mt-1">
            Please refresh the dashboard and try again.
          </p>
        </div>
      )}

      {/* Empty state */}
      {!alertsQuery.isLoading &&
        !alertsQuery.isError &&
        alerts.length === 0 && (
          <div className="text-center py-10">
            <div className="text-4xl mb-3">✓</div>

            <p className="text-sm font-semibold text-gray-700">
              All Clear
            </p>

            <p className="text-xs text-gray-500 mt-1">
              There are currently no unresolved inventory alerts.
            </p>
          </div>
        )}

      {/* Alerts */}
      {!alertsQuery.isLoading &&
        !alertsQuery.isError &&
        alerts.length > 0 && (
          <div className="space-y-3">
            {alerts.slice(0, 5).map((alert) => (
              <div
                key={alert.id}
                className={`border rounded-xl p-4 ${getSeverityStyles(
                  alert.severity
                )}`}
              >
                <div className="flex gap-3">
                  <span className="text-xl flex-shrink-0">
                    {getSeverityIcon(alert.severity)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-neutral-dark">
                        {alert.message}
                      </p>

                      <span className="text-[10px] font-semibold uppercase text-gray-500 whitespace-nowrap">
                        {getTypeLabel(alert.type)}
                      </span>
                    </div>

                    {alert.item && (
                      <div className="mt-2">
                        <p className="text-xs font-medium text-gray-700">
                          {alert.item.name}
                        </p>

                        <p className="text-xs text-gray-500">
                          {alert.item.itemId}
                        </p>
                      </div>
                    )}

                    <p className="text-xs text-gray-500 mt-2">
                      {formatDate(alert.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {alerts.length > 5 && (
              <p className="text-xs text-center text-gray-500 pt-2">
                Showing 5 of {alerts.length} active alerts
              </p>
            )}
          </div>
        )}
    </div>
  );
}