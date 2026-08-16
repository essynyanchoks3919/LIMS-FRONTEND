'use client';

import React, { useState } from 'react';
import { User } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface UserDetailModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

export default function UserDetailModal({
  user,
  isOpen,
  onClose,
}: UserDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return 'bg-purple-100 text-purple-800';
      case 'FACULTY_ADMIN':
        return 'bg-blue-100 text-blue-800';
      case 'TECHNICIAN':
        return 'bg-green-100 text-green-800';
      case 'RESEARCHER':
        return 'bg-orange-100 text-orange-800';
      case 'STUDENT':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (enabled: boolean) => {
    return enabled
      ? 'bg-green-100 text-green-800'
      : 'bg-gray-100 text-gray-800';
  };

  const getRoleDescription = (role: string) => {
    const descriptions: Record<string, string> = {
      SUPER_ADMIN: 'Full system access and administration capabilities',
      FACULTY_ADMIN: 'Faculty-level inventory and user management',
      TECHNICIAN: 'Inventory operations and maintenance tasks',
      RESEARCHER: 'Request and use laboratory items',
      STUDENT: 'Request laboratory items for coursework',
    };
    return descriptions[role] || 'User role';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{user.fullName}</DialogTitle>
          <DialogDescription>
            <Badge className={`mt-2 ${getRoleColor(user.role)}`}>
              {user.role}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">User ID</p>
            <p className="text-sm font-mono text-neutral-dark font-bold">{user.id}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Email</p>
            <p className="text-sm text-neutral-dark">{user.email}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Username</p>
            <p className="text-sm text-neutral-dark">{user.username}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Faculty</p>
            <p className="text-sm text-neutral-dark">{user.faculty}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Role Description</p>
            <p className="text-sm text-neutral-dark">
              {getRoleDescription(user.role)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Last Login</p>
            <p className="text-sm text-neutral-dark">
              {user.lastLogin
                ? new Date(user.lastLogin).toLocaleDateString()
                : 'Never logged in'}
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="mb-4">
          <p className="text-xs font-medium text-gray-500 uppercase mb-2">Status</p>
          <Badge className={getStatusColor(user.enabled)}>
            {user.enabled ? 'Active' : 'Inactive'}
          </Badge>
        </div>

        {/* Role Permissions */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
          <h4 className="font-semibold text-neutral-dark mb-3">
            Permissions for {user.role}:
          </h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
            {user.role === 'SUPER_ADMIN' && (
              <>
                <li>View and manage all inventory</li>
                <li>Approve/reject requests</li>
                <li>Manage users and roles</li>
                <li>View analytics and reports</li>
                <li>System administration</li>
              </>
            )}
            {user.role === 'FACULTY_ADMIN' && (
              <>
                <li>Manage faculty inventory</li>
                <li>View faculty requests</li>
                <li>Manage faculty users</li>
                <li>Faculty-level analytics</li>
              </>
            )}
            {user.role === 'TECHNICIAN' && (
              <>
                <li>Update inventory levels</li>
                <li>Record equipment maintenance</li>
                <li>Track calibration</li>
                <li>Manage stock movements</li>
              </>
            )}
            {user.role === 'RESEARCHER' && (
              <>
                <li>View available items</li>
                <li>Request items</li>
                <li>View own requests</li>
              </>
            )}
            {user.role === 'STUDENT' && (
              <>
                <li>View available items</li>
                <li>Request items for coursework</li>
                <li>View own requests</li>
              </>
            )}
          </ul>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
          {!isEditing && (
            <>
              <Button variant="outline">Disable Account</Button>
              <Button
                className="btn-primary"
                onClick={() => setIsEditing(true)}
              >
                Edit User
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}