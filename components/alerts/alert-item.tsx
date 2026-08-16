'use client';

import React from 'react';
import { Alert } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AlertItemProps {
  alert: Alert;
}

export default function AlertItem({ alert }: AlertItemProps) {
  const severityConfig = {
    DANGER: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: '🔴',
      text: 'text-red-700',
    },
    WARNING: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: '🟡',
      text: 'text-yellow-700',
    },
    INFO: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: '🔵',
      text: 'text-blue-700',
    },
  };

  const config = severityConfig[alert.severity];

  return (
    <div className={cn('p-4', config.bg, config.border, 'border-l-4')}>
      <div className="flex gap-3">
        <span className="flex-shrink-0 text-lg">{config.icon}</span>
        <div className="flex-1">
          <p className={cn('text-sm font-medium', config.text)}>{alert.message}</p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(alert.createdAt).toLocaleDateString()} at{' '}
            {new Date(alert.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </div>
    </div>
  );
}