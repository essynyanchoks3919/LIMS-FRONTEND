'use client';

import React, { useState } from 'react';
import { useInventory } from '@/lib/hooks/useInventory';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Input } from '@/components/ui/input';
import InventoryTable from '@/components/inventory/inventory-table';
import InventoryFilters from '@/components/inventory/inventory-filters';

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedFaculty, setSelectedFaculty] = useState<string>('All');

  const { getAllItems, searchItems } = useInventory();

  const query = searchTerm ? searchItems(searchTerm) : getAllItems();

  const filteredItems = (query.data || []).filter((item) => {
    const categoryMatch =
      selectedCategory === 'All' || item.category === selectedCategory;
    const facultyMatch =
      selectedFaculty === 'All' || item.faculty === selectedFaculty;
    return categoryMatch && facultyMatch;
  });

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-neutral-dark mb-2">
          Inventory Registry
        </h1>
        <p className="text-gray-600">Manage all laboratory items and assets</p>
      </div>

      {/* Filters */}
      <InventoryFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedFaculty={selectedFaculty}
        onFacultyChange={setSelectedFaculty}
      />

      {/* Table */}
      {query.isLoading ? (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-teal-500" />
        </div>
      ) : (
        <InventoryTable items={filteredItems} />
      )}

    </div>
  );
}