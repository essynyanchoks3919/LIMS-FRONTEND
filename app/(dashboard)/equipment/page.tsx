'use client';

import React, { useState } from 'react';
import { useEquipment } from '@/lib/hooks/useEquipment';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import EquipmentGrid from '@/components/equipment/equipment-grid';
import EquipmentFilters from '@/components/equipment/equipment-filters';

export default function EquipmentPage() {
  const [selectedFaculty, setSelectedFaculty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const { getAllEquipment } = useEquipment();
  const equipmentQuery = getAllEquipment();

  const allEquipment = equipmentQuery.data || [];

  const equipment = allEquipment.filter((item) => {
    const facultyMatch =
      selectedFaculty === 'All' ||
      item.faculty === selectedFaculty;

    const searchValue = searchTerm.trim().toLowerCase();

    const searchMatch =
      searchValue === '' ||
      item.name.toLowerCase().includes(searchValue) ||
      item.itemId.toLowerCase().includes(searchValue);

    return facultyMatch && searchMatch;
  });

  const maintenanceNeeded = equipment.filter(
    (equipmentItem) =>
      equipmentItem.status === 'MAINTENANCE'
  ).length;

  const calibrationOverdue = equipment.filter(
    (equipmentItem) => {
      if (!equipmentItem.lastCalibration) {
        return false;
      }

      const calibrationDate =
        new Date(equipmentItem.lastCalibration);

      const ninetyDaysAgo = new Date(
        Date.now() - 90 * 24 * 60 * 60 * 1000
      );

      return calibrationDate < ninetyDaysAgo;
    }
  ).length;

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-dark">
            Equipment
          </h1>

          <p className="text-gray-600 mt-1">
            Manage equipment lifecycle, calibration, and maintenance
          </p>
        </div>

        <Link href="/equipment/create">
          <Button className="btn-primary">
            + Add Equipment
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Total Equipment
          </p>

          <p className="text-2xl font-bold text-neutral-dark mt-1">
            {equipment.length}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Serviceable
          </p>

          <p className="text-2xl font-bold text-green-600 mt-1">
            {
              equipment.filter(
                (equipmentItem) =>
                  equipmentItem.status === 'OK'
              ).length
            }
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Maintenance
          </p>

          <p className="text-2xl font-bold text-orange-600 mt-1">
            {maintenanceNeeded}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">
            Calibration Overdue
          </p>

          <p className="text-2xl font-bold text-red-600 mt-1">
            {calibrationOverdue}
          </p>
        </div>

      </div>

      {/* Filters */}
      <EquipmentFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedFaculty={selectedFaculty}
        onFacultyChange={setSelectedFaculty}
      />

      {/* Loading */}
      {equipmentQuery.isLoading && (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-primary" />
        </div>
      )}

      {/* Error */}
      {equipmentQuery.isError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
          <p className="text-red-800 font-medium">
            Failed to load equipment.
          </p>

          <p className="text-red-600 text-sm mt-1">
            Please check your connection and try again.
          </p>
        </div>
      )}

      {/* Equipment Grid */}
      {!equipmentQuery.isLoading &&
        !equipmentQuery.isError && (
          <EquipmentGrid equipment={equipment} />
        )}

    </div>
  );
}
