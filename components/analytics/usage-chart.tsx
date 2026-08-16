'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function UsageChart() {
  const data = [
    { month: 'Nov', usage: 120 },
    { month: 'Dec', usage: 140 },
    { month: 'Jan', usage: 160 },
    { month: 'Feb', usage: 150 },
    { month: 'Mar', usage: 180 },
    { month: 'Apr', usage: 200 },
    { month: 'May', usage: 220 },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">
        Monthly Item Usage Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="usage"
            stroke="#00ACA3"
            name="Items Used"
            dot={{ fill: '#00ACA3' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}