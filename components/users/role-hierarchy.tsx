'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';

export default function RoleHierarchy() {
  const roles = [
    {
      name: 'Super Admin',
      access: 'Full Access',
      color: 'bg-purple-100 text-purple-800',
      icon: '👑',
      description: 'Complete system control',
    },
    {
      name: 'Faculty Admin',
      access: 'Faculty Scope',
      color: 'bg-blue-100 text-blue-800',
      icon: '📋',
      description: 'Faculty-level management',
    },
    {
      name: 'Technician',
      access: 'Inventory + Ops',
      color: 'bg-green-100 text-green-800',
      icon: '🔧',
      description: 'Inventory operations',
    },
    {
      name: 'Researcher',
      access: 'Read + Request',
      color: 'bg-orange-100 text-orange-800',
      icon: '🔬',
      description: 'Request items',
    },
    {
      name: 'Student',
      access: 'Request Only',
      color: 'bg-gray-100 text-gray-800',
      icon: '👤',
      description: 'Limited access',
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">Role Hierarchy</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {roles.map((role) => (
          <div key={role.name} className={`${role.color} rounded-lg p-4 text-center`}>
            <div className="text-3xl mb-2">{role.icon}</div>
            <p className="font-semibold text-sm mb-1">{role.name}</p>
            <p className="text-xs opacity-80 mb-2">{role.access}</p>
            <p className="text-xs opacity-60">{role.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}