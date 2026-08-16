'use client';

import React, { useState } from 'react';
import { Alert } from '@/lib/types';
import { Button } from '@/components/ui/button';
import AlertPopover from './alert-popover';

interface AlertBellProps {
  alerts: Alert[];
}

export default function AlertBell({ alerts }: AlertBellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dangerCount = alerts.filter(a => a.severity === 'DANGER').length;

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="sm"
        className="relative h-10 w-10 p-0"
      >
        🔔
        {dangerCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-coral-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {dangerCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <AlertPopover alerts={alerts} onClose={() => setIsOpen(false)} />
      )}
    </div>
  );
}