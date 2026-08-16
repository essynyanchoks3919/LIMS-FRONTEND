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

interface ChemicalFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedHazard: string;
  onHazardChange: (hazard: string) => void;
}

const HAZARDS = [
  'All',
  'CORROSIVE',
  'FLAMMABLE',
  'TOXIC_CARCINOGEN',
  'BSL_1',
  'NONE',
];

export default function ChemicalFilters({
  searchTerm,
  onSearchChange,
  selectedHazard,
  onHazardChange,
}: ChemicalFiltersProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Search Chemicals
          </label>
          <Input
            placeholder="Search by name or CAS number..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Hazard Class
          </label>
          <Select value={selectedHazard} onValueChange={onHazardChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HAZARDS.map((hazard) => (
                <SelectItem key={hazard} value={hazard}>
                  {hazard === 'All' ? 'All Hazard Classes' : hazard}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}