'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { cn } from '@/lib/utils';

const MODULES = [
  { id: 'dashboard', label: 'Dashboard', icon: '◈', href: '/dashboard' },
  { id: 'inventory', label: 'Inventory', icon: '◇', href: '/inventory' },
  { id: 'chemicals', label: 'Chemicals', icon: '⬬', href: '/chemicals' },
  { id: 'equipment', label: 'Equipment', icon: '◎', href: '/equipment' },
  { id: 'requests', label: 'Requests', icon: '◷', href: '/requests' },
  { id: 'procurement', label: 'Procurement', icon: '◈', href: '/procurement' },
  { id: 'analytics', label: 'Analytics', icon: '◈', href: '/analytics' },
  { id: 'hazmat', label: 'HazMat', icon: '⚠', href: '/hazmat' },
  { id: 'users', label: 'Users', icon: '◉', href: '/users' },
];

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();
  const { getCurrentUser } = useAuth();
  const user = getCurrentUser();

  return (
    <aside
      className={cn(
        'bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out',
        isOpen ? 'w-64' : 'w-20'
      )}
    >
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="flex-shrink-0 w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold group-hover:bg-teal-600 transition-colors">
            ◈
          </div>
          {isOpen && (
            <div>
              <h1 className="text-lg font-bold text-neutral-dark">LIMS</h1>
              <p className="text-xs text-gray-500">Laboratory</p>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {MODULES.map((module) => {
            const isActive = pathname === module.href;
            return (
              <li key={module.id}>
                <Link
                  href={module.href}
                  title={!isOpen ? module.label : ''}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-teal-50 text-teal-600 border-l-4 border-teal-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  )}
                >
                  <span className="text-lg flex-shrink-0">{module.icon}</span>
                  {isOpen && (
                    <div className="flex-1">
                      <p className="text-sm font-medium">{module.label}</p>
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-gray-200">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50">
          <div className="flex-shrink-0 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          {isOpen && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-dark truncate">
                {user?.fullName || 'User'}
              </p>
              <p className="text-xs text-gray-500 truncate">{user?.role || 'User'}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}