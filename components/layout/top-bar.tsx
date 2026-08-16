'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { useAlerts } from '@/lib/hooks/useAlerts';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Alert } from '@/components/ui/alert';

interface TopBarProps {
  onToggleSidebar: () => void;
}

export default function TopBar({
  onToggleSidebar,
}: TopBarProps) {
  const pathname = usePathname();

  const { logout } = useAuth();
  const { getUnresolvedAlerts } = useAlerts();

  const alertsQuery = getUnresolvedAlerts();

  /*
   * Prevent hydration mismatch caused by Date/Time.
   */
  const [mounted, setMounted] = useState(false);

  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setMounted(true);

    const updateDateTime = () => {
      const now = new Date();

      setCurrentDate(
        now.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      );

      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };

    updateDateTime();

    /*
     * Keep the clock updated every minute.
     */
    const interval = setInterval(updateDateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  const getPageTitle = () => {
    const titles: Record<string, string> = {
      '/dashboard': 'Dashboard',
      '/inventory': 'Inventory Registry',
      '/chemicals': 'Chemicals & Reagents',
      '/equipment': 'Equipment Management',
      '/requests': 'Item Requests',
      '/procurement': 'Procurement Orders',
      '/analytics': 'Analytics & Reports',
      '/hazmat': 'Hazmat Management',
      '/users': 'User Management',
    };

    return titles[pathname] || 'Dashboard';
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">

      {/* Left side */}
      <div className="flex items-center gap-4">

        <Button
          onClick={onToggleSidebar}
          variant="outline"
          size="sm"
          className="h-10 w-10 p-0"
        >
          ☰
        </Button>

        <div>
          <h2 className="text-lg font-semibold text-neutral-dark">
            {getPageTitle()}
          </h2>

          <p className="text-xs text-gray-500">
            Manage your laboratory inventory
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">

        {/* Alerts */}
        {alertsQuery.isLoading ? (
          <LoadingSpinner className="h-5 w-5" />
        ) : (
          <Alert alerts={alertsQuery.data || []} />
        )}

        {/* User Menu */}
        <div className="flex items-center gap-4 pl-4 border-l border-gray-200">

          {/* Date and Time */}
          <div className="text-right text-sm">

            {mounted ? (
              <>
                <p className="font-medium text-neutral-dark">
                  {currentDate}
                </p>

                <p className="text-gray-500 text-xs">
                  {currentTime}
                </p>
              </>
            ) : (
              /*
               * Render stable HTML during SSR and
               * the first client render.
               */
              <>
                <p className="font-medium text-neutral-dark">
                  &nbsp;
                </p>

                <p className="text-gray-500 text-xs">
                  &nbsp;
                </p>
              </>
            )}

          </div>

          {/* Logout */}
          <Button
            onClick={logout}
            variant="outline"
            size="sm"
            className="text-coral-600 border-coral-200 hover:bg-coral-50"
          >
            Logout
          </Button>

        </div>
      </div>
    </header>
  );
}
