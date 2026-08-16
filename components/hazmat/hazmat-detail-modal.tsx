'use client';

import React from 'react';
import { InventoryItem } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HazmatDetailModalProps {
  item: InventoryItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function HazmatDetailModal({
  item,
  isOpen,
  onClose,
}: HazmatDetailModalProps) {
  const getHazardInfo = (hazard: string | undefined) => {
    const info: Record<string, { color: string; description: string }> = {
      CORROSIVE: {
        color: 'bg-orange-100 text-orange-800',
        description:
          'This substance causes severe skin burns and eye damage. Store in designated acid cabinet.',
      },
      FLAMMABLE: {
        color: 'bg-yellow-100 text-yellow-800',
        description:
          'Highly flammable. Keep away from heat, sparks, and open flames. Store in flammable cabinet.',
      },
      TOXIC_CARCINOGEN: {
        color: 'bg-red-100 text-red-800',
        description:
          'Known carcinogen. Requires specialized handling. Minimize exposure. Use fume hood.',
      },
      BSL_1: {
        color: 'bg-blue-100 text-blue-800',
        description:
          'Biological hazard level 1. Use proper biosafety procedures. Autoclave required for disposal.',
      },
    };
    return info[hazard || ''] || { color: 'bg-gray-100 text-gray-800', description: '' };
  };

  const hazardInfo = getHazardInfo(item.hazardClass);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{item.name}</DialogTitle>
          <DialogDescription>
            <Badge className={`mt-2 ${hazardInfo.color}`}>{item.hazardClass}</Badge>
          </DialogDescription>
        </DialogHeader>

        {/* Hazard Information */}
        <div className={`p-4 ${hazardInfo.color} rounded-lg mb-6`}>
          <p className="font-semibold mb-2">Hazard Classification & Safety Info:</p>
          <p>{hazardInfo.description}</p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Item ID</p>
            <p className="text-sm font-mono text-neutral-dark font-bold">
              {item.itemId}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Category</p>
            <p className="text-sm text-neutral-dark">{item.category}</p>
          </div>
          {item.casNumber && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">CAS Number</p>
              <p className="text-sm font-mono text-neutral-dark">{item.casNumber}</p>
            </div>
          )}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Faculty</p>
            <p className="text-sm text-neutral-dark">{item.faculty}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Stock Level</p>
            <p className="text-sm font-mono text-neutral-dark font-bold">
              {item.currentStock} {item.unit}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Min Stock</p>
            <p className="text-sm font-mono text-neutral-dark">
              {item.minStock} {item.unit}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Storage Temp</p>
            <p className="text-sm text-neutral-dark">
              {item.storageTemperature || 'Ambient'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Location</p>
            <p className="text-sm text-neutral-dark">{item.location}</p>
          </div>
          {item.expiryDate && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">Expiry Date</p>
              <p className="text-sm text-neutral-dark">
                {new Date(item.expiryDate).toLocaleDateString()}
              </p>
            </div>
          )}
        </div>

        {/* Safety Precautions */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-neutral-dark mb-3">Safety Precautions:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
            <li>Wear appropriate PPE before handling</li>
            <li>Use in well-ventilated area or fume hood</li>
            <li>Have SDS available before use</li>
            <li>Do not mix with incompatible substances</li>
            <li>Follow proper disposal procedures</li>
            <li>Report any spills immediately</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
          <Button className="btn-secondary">Download SDS (PDF)</Button>
          <Button className="btn-primary">Request Item</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}