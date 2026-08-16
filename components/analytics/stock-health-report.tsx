'use client';

import React from 'react';
import { InventoryItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface StockHealthReportProps {
  items: InventoryItem[];
}

export default function StockHealthReport({ items }: StockHealthReportProps) {
  const okItems = items.filter((i) => i.status === 'OK').length;
  const lowItems = items.filter((i) => i.status === 'LOW').length;
  const outItems = items.filter((i) => i.status === 'OUT').length;
  const expiringItems = items.filter((i) => i.status === 'EXPIRING').length;

  const stockHealthData = [
    { label: 'In Stock', value: okItems, color: 'bg-green-50 border-green-200', textColor: 'text-green-800' },
    { label: 'Low Stock', value: lowItems, color: 'bg-yellow-50 border-yellow-200', textColor: 'text-yellow-800' },
    { label: 'Out of Stock', value: outItems, color: 'bg-red-50 border-red-200', textColor: 'text-red-800' },
    { label: 'Expiring', value: expiringItems, color: 'bg-orange-50 border-orange-200', textColor: 'text-orange-800' },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">Stock Health Status</h3>
      <div className="space-y-3">
        {stockHealthData.map((item) => (
          <div
            key={item.label}
            className={`${item.color} border-2 rounded-lg p-4`}
          >
            <div className="flex items-center justify-between">
              <span className={`font-medium ${item.textColor}`}>{item.label}</span>
              <span className={`text-2xl font-bold ${item.textColor}`}>{item.value}</span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  item.label === 'In Stock'
                    ? 'bg-green-500'
                    : item.label === 'Low Stock'
                    ? 'bg-yellow-500'
                    : item.label === 'Out of Stock'
                    ? 'bg-red-500'
                    : 'bg-orange-500'
                }`}
                style={{ width: `${(item.value / items.length) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}