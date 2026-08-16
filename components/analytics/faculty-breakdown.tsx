'use client';

import React from 'react';
import { InventoryItem } from '@/lib/types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface FacultyBreakdownProps {
  items: InventoryItem[];
}

export default function FacultyBreakdown({ items }: FacultyBreakdownProps) {
  const facultyData = [
    {
      name: 'Health Sciences',
      value: items.filter((i) => i.faculty === 'HEALTH_SCIENCES').length,
      color: '#00ACA3',
    },
    {
      name: 'Engineering',
      value: items.filter((i) => i.faculty === 'ENGINEERING').length,
      color: '#D8C503',
    },
    {
      name: 'Education',
      value: items.filter((i) => i.faculty === 'EDUCATION').length,
      color: '#F58869',
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">
        Inventory by Faculty
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={facultyData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {facultyData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}