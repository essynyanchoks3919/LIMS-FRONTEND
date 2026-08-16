'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useChemical } from '@/lib/hooks/useChemical';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import ChemicalsTable from '@/components/chemicals/chemicals-table';
import ChemicalFilters from '@/components/chemicals/chemical-filters';
import HazmatAlert from '@/components/chemicals/hazmat-alert';

export default function ChemicalsPage() {

  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHazard, setSelectedHazard] = useState<string>('All');

  const { getAllChemicals } = useChemical();

  const chemicalsQuery = getAllChemicals();


  const chemicals = (chemicalsQuery.data || []).filter((chemical) => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const searchMatch =
      normalizedSearch.length === 0 ||
      chemical.name.toLowerCase().includes(normalizedSearch) ||
      chemical.itemId.toLowerCase().includes(normalizedSearch) ||
      (chemical.casNumber || '')
        .toLowerCase()
        .includes(normalizedSearch);

    const hazardMatch =
      selectedHazard === 'All' ||
      chemical.hazardClass === selectedHazard;

    return searchMatch && hazardMatch;
  });

  const hazmatChemicals = chemicals.filter(
    (chemical) =>
      chemical.hazardClass &&
      chemical.hazardClass !== 'NONE'
  );

  const expiringChemicals = chemicals.filter((chemical) => {
    if (!chemical.expiryDate) {
      return false;
    }

    const expiryDate = new Date(chemical.expiryDate);

    const thirtyDaysFromNow = new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000
    );

    return expiryDate <= thirtyDaysFromNow;
  });

  const lowStockChemicals = chemicals.filter(
    (chemical) =>
      chemical.currentStock < chemical.minStock
  );

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
{/* Header */}
<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
  <div>
    <h1 className="text-4xl font-bold text-neutral-dark mb-2">
      Chemicals & Reagents
    </h1>

    <p className="text-gray-600">
      Manage chemical inventory with hazmat tracking and SDS
      compliance
    </p>
  </div>

 <Link href="/chemicals/create">
          <Button className="btn-primary">
            + Add Chemical
          </Button>
        </Link>
     </div>

      {/* HazMat Notice */}
      <HazmatAlert />

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Total Chemicals
          </p>

          <p className="text-2xl font-bold text-neutral-dark mt-1">
            {chemicals.length}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Hazmat Items
          </p>

          <p className="text-2xl font-bold text-accent mt-1">
            {hazmatChemicals.length}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Expiring Soon
          </p>

          <p className="text-2xl font-bold text-orange-600 mt-1">
            {expiringChemicals.length}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Low Stock
          </p>

          <p className="text-2xl font-bold text-red-600 mt-1">
            {lowStockChemicals.length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <ChemicalFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedHazard={selectedHazard}
        onHazardChange={setSelectedHazard}
      />

      {/* Loading */}
      {chemicalsQuery.isLoading && (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-primary" />
        </div>
      )}

      {/* Error */}
      {chemicalsQuery.isError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="font-semibold text-red-800 mb-2">
            Unable to load chemicals
          </h3>

          <p className="text-sm text-red-700">
            The chemical inventory could not be retrieved from
            the server. Please check that the backend is running
            and try again.
          </p>
        </div>
      )}

      {/* Table */}
      {!chemicalsQuery.isLoading &&
        !chemicalsQuery.isError && (
          <ChemicalsTable chemicals={chemicals} />
        )}
    </div>
  );
}

