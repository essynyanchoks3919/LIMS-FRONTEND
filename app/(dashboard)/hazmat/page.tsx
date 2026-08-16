'use client';

import React, { useState } from 'react';
import { useInventory } from '@/lib/hooks/useInventory';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import HazmatStats from '@/components/hazmat/hazmat-stats';
import HazmatGrid from '@/components/hazmat/hazmat-grid';
import HazmatCompliance from '@/components/hazmat/hazmat-compliance';

export default function HazmatPage() {
  const { getAllItems } = useInventory();
  const itemsQuery = getAllItems();

  const hazmatItems = (itemsQuery.data || []).filter(
    (item) =>
      item.hazardClass &&
      item.hazardClass !== 'NONE' &&
      item.hazardClass !== null
  );

  const hazardCounts = {
    corrosive: hazmatItems.filter((i) => i.hazardClass === 'CORROSIVE').length,
    flammable: hazmatItems.filter((i) => i.hazardClass === 'FLAMMABLE').length,
    toxic: hazmatItems.filter((i) => i.hazardClass === 'TOXIC_CARCINOGEN').length,
    bsl: hazmatItems.filter((i) => i.hazardClass === 'BSL_1').length,
  };

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-neutral-dark mb-2">Hazardous Materials</h1>
        <p className="text-gray-600">
          Manage hazardous materials with safety compliance and SDS documentation
        </p>
      </div>

      {/* Compliance Notice */}
      <HazmatCompliance />

      {/* Stats */}
      <HazmatStats counts={hazardCounts} totalItems={hazmatItems.length} />

      {/* Content */}
      {itemsQuery.isLoading ? (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-primary" />
        </div>
      ) : (
        <HazmatGrid items={hazmatItems} />
      )}
    </div>
  );
}