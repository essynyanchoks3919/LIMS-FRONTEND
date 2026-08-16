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

interface InventoryDetailModalProps {
  item: InventoryItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function InventoryDetailModal({
  item,
  isOpen,
  onClose,
}: InventoryDetailModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{item.name}</DialogTitle>
          <DialogDescription>
            <Badge className="mt-2">{item.itemId}</Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Category</p>
            <p className="text-sm text-neutral-dark font-medium">{item.category}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Faculty</p>
            <p className="text-sm text-neutral-dark font-medium">{item.faculty}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Location</p>
            <p className="text-sm text-neutral-dark">{item.location}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Stock</p>
            <p className="text-sm text-neutral-dark font-medium">
              {item.currentStock} {item.unit}
            </p>
          </div>
          {item.casNumber && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">CAS Number</p>
              <p className="text-sm font-mono text-neutral-dark">{item.casNumber}</p>
            </div>
          )}
          {item.storageTemperature && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">
                Storage Temperature
              </p>
              <p className="text-sm text-neutral-dark">{item.storageTemperature}</p>
            </div>
          )}
          {item.expiryDate && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">Expiry Date</p>
              <p className="text-sm text-neutral-dark">{item.expiryDate}</p>
            </div>
          )}
          {item.hazardClass && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">Hazard</p>
              <Badge className="mt-1 bg-red-100 text-red-800">
                {item.hazardClass}
              </Badge>
            </div>
          )}
        </div>

        {item.description && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 uppercase mb-1">
              Description
            </p>
            <p className="text-sm text-neutral-dark">{item.description}</p>
          </div>
        )}

        <div className="flex gap-3 justify-end pt-4 border-t">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
          <Button className="btn-primary">Request Item</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}