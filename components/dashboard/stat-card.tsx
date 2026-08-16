import React from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: number;
  icon: string;
  color: 'teal' | 'coral' | 'gold' | 'gray';
  trend?: string;
}

export default function StatCard({
  label,
  value,
  icon,
  color,
  trend,
}: StatCardProps) {
  const colorConfig = {
    teal: 'bg-teal-50 text-teal-600',
    coral: 'bg-coral-50 text-coral-600',
    gold: 'bg-gold-50 text-gold-600',
    gray: 'bg-gray-50 text-gray-600',
  };

  return (
    <div className="card-base p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className="text-3xl font-bold text-neutral-dark">{value}</p>
          {trend && <p className="text-xs text-gray-500 mt-2">{trend}</p>}
        </div>
        <div className={cn('text-3xl p-3 rounded-lg', colorConfig[color])}>
          {icon}
        </div>
      </div>
    </div>
  );
}