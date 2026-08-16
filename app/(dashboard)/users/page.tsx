'use client';

import React, { useState } from 'react';
import { useUsers } from '@/lib/hooks/useUsers';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import UsersTable from '@/components/users/users-table';
import RoleHierarchy from '@/components/users/role-hierarchy';
import UserFilters from '@/components/users/user-filters';

export default function UsersPage() {
  const [filterRole, setFilterRole] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  //  Call useUsers directly to get your data, loading, and error states
  const { data: users, isLoading, error } = useUsers();
  const usersQuery = useUsers();
  const filteredUsers = (usersQuery.data || [])
    .filter((user) => {
      const roleMatch = filterRole === 'All' || user.role === filterRole;
      const searchMatch =
        user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());
      return roleMatch && searchMatch;
    });

  const activeUsers = usersQuery.data?.filter((u) => u.enabled).length || 0;
  const adminUsers = usersQuery.data?.filter((u) => u.role === 'SUPER_ADMIN').length || 0;
  const inactiveUsers = usersQuery.data?.filter((u) => !u.enabled).length || 0;

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-neutral-dark">Users & Access Control</h1>
            {/* Add button */}
        </div>
        <p className="text-gray-600">
          Manage system users, roles, and permission settings
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Total Users</p>
          <p className="text-2xl font-bold text-neutral-dark mt-1">
            {usersQuery.data?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Active Users</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{activeUsers}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Administrators</p>
          <p className="text-2xl font-bold text-primary mt-1">{adminUsers}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 font-medium">Inactive Users</p>
          <p className="text-2xl font-bold text-gray-600 mt-1">{inactiveUsers}</p>
        </div>
      </div>

      {/* Role Hierarchy */}
      <RoleHierarchy />

      {/* Filters */}
      <UserFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterRole={filterRole}
        onFilterChange={setFilterRole}
      />

      {/* Table */}
      {usersQuery.isLoading ? (
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner className="h-12 w-12 text-primary" />
        </div>
      ) : (
        <UsersTable users={filteredUsers} />
      )}
    </div>
  );
}