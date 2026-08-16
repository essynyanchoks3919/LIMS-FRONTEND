'use client';

import React from 'react';

interface HazmatStatsProps {
  counts: {
    corrosive: number;
    flammable: number;
    toxic: number;
    bsl: number;
  };
  totalItems: number;
}

export default function HazmatStats({ counts, totalItems }: HazmatStatsProps) {
  const stats = [
    {
      label: 'Corrosive Materials',
      value: counts.corrosive,
      color: 'bg-orange-100 text-orange-800',
      icon: '⚠️',
    },
    {
      label: 'Flammable Materials',
      value: counts.flammable,
      color: 'bg-yellow-100 text-yellow-800',
      icon: '🔥',
    },
    {
      label: 'Toxic / Carcinogens',
      value: counts.toxic,
      color: 'bg-red-100 text-red-800',
      icon: '☠️',
    },
    {
      label: 'Biological (BSL-1)',
      value: counts.bsl,
      color: 'bg-blue-100 text-blue-800',
      icon: '🧬',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.color} rounded-lg p-6 border-2 border-current`}
        >
          <p className="text-3xl mb-2">{stat.icon}</p>
          <p className="text-sm font-medium opacity-80">{stat.label}</p>
          <p className="text-3xl font-bold mt-2">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}