'use client';

import React, { useEffect, useRef } from 'react';
import { Alert } from '@/lib/types';
import AlertItem from './alert-item';

interface AlertPopoverProps {
  alerts: Alert[];
  onClose: () => void;
}

export default function AlertPopover({ alerts, onClose }: AlertPopoverProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-xl border border-gray-200 z-50 max-h-96 overflow-y-auto"
    >
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-neutral-dark">System Alerts</h3>
        <p className="text-xs text-gray-500">{alerts.length} active alerts</p>
      </div>

      <div className="divide-y divide-gray-200">
        {alerts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No active alerts</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <AlertItem key={alert.id} alert={alert} />
          ))
        )}
      </div>
    </div>
  );
}