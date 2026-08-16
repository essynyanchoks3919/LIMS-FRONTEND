'use client';

import React, { useState } from 'react';
import { InventoryItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import HazmatDetailModal from './hazmat-detail-modal';

interface HazmatGridProps {
  items: InventoryItem[];
}

export default function HazmatGrid({ items }: HazmatGridProps) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getHazardColor = (hazard: string | undefined) => {
    switch (hazard) {
      case 'CORROSIVE':
        return {
          bg: 'bg-orange-50',
          border: 'border-orange-300',
          badge: 'bg-orange-100 text-orange-800',
          icon: '⚠️',
        };
      case 'FLAMMABLE':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-300',
          badge: 'bg-yellow-100 text-yellow-800',
          icon: '🔥',
        };
      case 'TOXIC_CARCINOGEN':
        return {
          bg: 'bg-red-50',
          border: 'border-red-300',
          badge: 'bg-red-100 text-red-800',
          icon: '☠️',
        };
      case 'BSL_1':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-300',
          badge: 'bg-blue-100 text-blue-800',
          icon: '🧬',
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-300',
          badge: 'bg-gray-100 text-gray-800',
          icon: '•',
        };
    }
  };

  const handleCardClick = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  return (
    <>
      {items.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No hazardous materials registered</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => {
            const config = getHazardColor(item.hazardClass);
            return (
              <div
                key={item.id}
                className={`${config.bg} border-2 ${config.border} rounded-lg p-6 cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => handleCardClick(item)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{config.icon}</span>
                  <Badge className={config.badge}>{item.hazardClass}</Badge>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-neutral-dark mb-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 font-mono mb-4">{item.itemId}</p>

                {/* Details */}
                <div className="space-y-2 text-sm mb-4">
                  {item.casNumber && (
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">CAS:</span>
                      <span className="font-mono text-neutral-dark">{item.casNumber}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600 font-medium">Storage:</span>
                    <span className="text-neutral-dark">
                      {item.storageTemperature || 'Ambient'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 font-medium">Location:</span>
                    <span className="text-neutral-dark">{item.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 font-medium">Stock:</span>
                    <span className="font-mono text-neutral-dark font-bold">
                      {item.currentStock} {item.unit}
                    </span>
                  </div>
                </div>

                {/* SDS Button */}
                <Button
                  className="w-full text-sm font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(item);
                  }}
                >
                  View SDS & Details
                </Button>
              </div>
            );
          })}
        </div>
      )}

      {selectedItem && (
        <HazmatDetailModal
          item={selectedItem}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
        />
      )}
    </>
  );
}