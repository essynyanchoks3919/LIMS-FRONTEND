'use client';

import React from 'react';
import { InventoryItem } from '@/lib/types';

interface HazmatReportProps {
  items: InventoryItem[];
}

export default function HazmatReport({ items }: HazmatReportProps) {
  const hazmatItems = items.filter((i) => i.hazardClass && i.hazardClass !== 'NONE');

  const hazardBreakdown = {
    corrosive: hazmatItems.filter((i) => i.hazardClass === 'CORROSIVE').length,
    flammable: hazmatItems.filter((i) => i.hazardClass === 'FLAMMABLE').length,
    toxic: hazmatItems.filter((i) => i.hazardClass === 'TOXIC_CARCINOGEN').length,
    bsl: hazmatItems.filter((i) => i.hazardClass === 'BSL_1').length,
  };

  const hazardData = [
    { label: 'Corrosive', value: hazardBreakdown.corrosive, color: 'bg-orange-100 text-orange-800' },
    { label: 'Flammable', value: hazardBreakdown.flammable, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Toxic/Carcinogen', value: hazardBreakdown.toxic, color: 'bg-red-100 text-red-800' },
    { label: 'Biological (BSL-1)', value: hazardBreakdown.bsl, color: 'bg-blue-100 text-blue-800' },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">
        Hazardous Materials Summary
      </h3>
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-3">
          <span className="font-semibold">{hazmatItems.length}</span> hazardous items registered
          with SDS compliance tracking
        </p>
      </div>
      <div className="space-y-2">
        {hazardData.map((item) => (
          <div
            key={item.label}
            className={`${item.color} rounded-lg p-3 flex items-center justify-between`}
          >
            <span className="font-medium">{item.label}</span>
            <span className="font-bold text-lg">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}