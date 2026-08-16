'use client';

import React from 'react';

export default function HazmatCompliance() {
  return (
    <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-600 p-6 mb-6 rounded-r-lg">
      <div className="flex gap-4">
        <div className="text-4xl flex-shrink-0">⚠️</div>
        <div>
          <h2 className="font-bold text-red-900 mb-2 text-lg">
            HazMat Control & Compliance Area
          </h2>
          <p className="text-sm text-red-800 mb-3">
            All items in this registry require Safety Data Sheets (SDS). Personnel must
            complete HazMat training before access. Chemical incompatibilities are
            automatically flagged.
          </p>
          <div className="bg-white bg-opacity-50 p-3 rounded text-sm text-red-900">
            <span className="font-bold">Critical Safety Requirements:</span>
            <ul className="list-disc list-inside mt-1 text-xs">
              <li>Current HazMat training certification required</li>
              <li>PPE verification before handling</li>
              <li>Proper storage temperature maintenance</li>
              <li>Incompatibility matrix compliance</li>
              <li>Emergency procedures training</li>
              <li>Waste disposal per protocol HMSW-2024</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}