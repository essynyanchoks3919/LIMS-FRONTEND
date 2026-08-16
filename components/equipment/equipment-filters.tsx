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

interface EquipmentFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedFaculty: string;
  onFacultyChange: (faculty: string) => void;
}

const FACULTIES = ['All', 'HEALTH_SCIENCES', 'ENGINEERING', 'EDUCATION'];

export default function EquipmentFilters({
  searchTerm,
  onSearchChange,
  selectedFaculty,
  onFacultyChange,
}: EquipmentFiltersProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Search Equipment
          </label>
          <Input
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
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