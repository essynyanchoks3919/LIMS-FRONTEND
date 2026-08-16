'use client';

import React from 'react';

export default function HazmatAlert() {
  return (
    <div className="bg-orange-50 border-l-4 border-orange-600 p-4 mb-6 rounded-r-lg">
      <div className="flex gap-3">
        <div className="text-2xl flex-shrink-0">⚠️</div>
        <div>
          <h3 className="font-bold text-orange-900 mb-1">HazMat Compliance Notice</h3>
          <p className="text-sm text-orange-800">
            All personnel handling hazardous materials must have current SDS training.
            Chemical incompatibilities are flagged automatically. Contact the Health &
            Safety Officer for disposal procedures. Verify PPE before use.
          </p>
        </div>
      </div>
    </div>
  );
}