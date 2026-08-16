'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import Sidebar from '@/components/layout/sidebar';
import TopBar from '@/components/layout/top-bar';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  /*
   * Prevent hydration mismatch.
   *
   * During server rendering and the first client render,
   * we render the same loading screen.
   *
   * After the component mounts in the browser, we allow
   * the authentication query to determine what to display.
   */
  const [mounted, setMounted] = useState(false);

  const { currentUserQuery } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  /*
   * IMPORTANT:
   *
   * The server and the first client render will both
   * display this exact same HTML.
   */
  if (!mounted) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner className="h-12 w-12 text-teal-500" />
      </div>
    );
  }

  /*
   * Once mounted, allow React Query authentication
   * state to determine whether we should continue
   * displaying the loading screen.
   */
  if (currentUserQuery.isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner className="h-12 w-12 text-teal-500" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-neutral-lighter">
      <Sidebar isOpen={sidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          onToggleSidebar={() =>
            setSidebarOpen((previous) => !previous)
          }
        />

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

