'use client';

import React, { useState } from 'react';
import { Equipment } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import EquipmentDetailModal from './equipment-detail-modal';

interface EquipmentGridProps {
  equipment: Equipment[];
}

export default function EquipmentGrid({ equipment }: EquipmentGridProps) {
  const [selectedEquipment, setSelectedEquipment] =     useState<Equipment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK':
        return 'bg-green-100 text-green-800';
      case 'MAINTENANCE':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const isCalibrationOverdue = (date: string | undefined) => {
    if (!date) return false;
    const calibrationDate = new Date(date);
    const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
    return calibrationDate < ninetyDaysAgo;
  };

  const handleCardClick = (item: InventoryItem) => {
    setSelectedEquipment(item);
    setIsModalOpen(true);
  };

  return (
    <>
      {equipment.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No equipment found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {equipment.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleCardClick(item)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <Badge className={getStatusColor(item.status)}>
                  {item.status}
                </Badge>
                {isCalibrationOverdue(item.lastCalibration) && (
                  <Badge className="bg-red-100 text-red-800">⚠ Overdue</Badge>
                )}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-neutral-dark mb-1">
                {item.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4 font-mono">{item.itemId}</p>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium uppercase">Stock</p>
                  <p className="text-lg font-bold text-neutral-dark">
                    {item.currentStock}
                  </p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium uppercase">Faculty</p>
                  <p className="text-sm font-medium text-neutral-dark">
                    {item.faculty}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-600 font-medium">Location</p>
                <p className="text-sm text-blue-900">{item.location}</p>
              </div>

              {/* Last Calibration */}
              {item.lastCalibration && (
                <div className="text-xs text-gray-600 mb-4">
                  <span className="font-medium">Last Calibration: </span>
                  {new Date(item.lastCalibration).toLocaleDateString()}
                </div>
              )}

              {/* Custodian */}
              {item.custodian && (
                <div className="text-xs text-gray-600 mb-4">
                  <span className="font-medium">Custodian: </span>
                  {item.custodian}
                </div>
              )}

              {/* Action Button */}
              <Button
                className="w-full btn-primary text-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(item);
                }}
              >
                View Details
              </Button>
            </div>
          ))}
        </div>
      )}

      {selectedEquipment && (
        <EquipmentDetailModal
          equipment={selectedEquipment}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedEquipment(null);
          }}
        />
      )}
    </>
  );
}