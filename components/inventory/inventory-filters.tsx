'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface InventoryFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedFaculty: string;
  onFacultyChange: (faculty: string) => void;
}

const CATEGORIES = [
  'All',
  'CHEMICAL',
  'REAGENT',
  'EQUIPMENT',
  'CONSUMABLE',
  'BIOLOGICAL',
];
const FACULTIES = ['All', 'HEALTH_SCIENCES', 'ENGINEERING', 'EDUCATION'];

export default function InventoryFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedFaculty,
  onFacultyChange,
}: InventoryFiltersProps) {
  return (
    <div className="card-base p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Search Items
          </label>
          <Input
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Category
          </label>
          <Select value={selectedCategory} onValueChange={onCategoryChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Faculty
          </label>
          <Select value={selectedFaculty} onValueChange={onFacultyChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FACULTIES.map((fac) => (
                <SelectItem key={fac} value={fac}>
                  {fac === 'All' ? 'All Faculties' : fac}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}