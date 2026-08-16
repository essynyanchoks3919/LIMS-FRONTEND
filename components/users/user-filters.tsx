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

interface UserFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filterRole: string;
  onFilterChange: (role: string) => void;
}

const ROLES = [
  'All',
  'SUPER_ADMIN',
  'FACULTY_ADMIN',
  'TECHNICIAN',
  'RESEARCHER',
  'STUDENT',
];

export default function UserFilters({
  searchTerm,
  onSearchChange,
  filterRole,
  onFilterChange,
}: UserFiltersProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Search Users
          </label>
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Role
          </label>
          <Select value={filterRole} onValueChange={onFilterChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {role === 'All' ? 'All Roles' : role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}