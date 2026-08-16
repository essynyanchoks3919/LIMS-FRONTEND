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
import { useEquipment } from '@/lib/hooks/useEquipment';

interface EquipmentDetailModalProps {
  equipment: InventoryItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function EquipmentDetailModal({
  equipment,
  isOpen,
  onClose,
}: EquipmentDetailModalProps) {
  const { deleteEquipmentMutation } = useEquipment();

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

  const isCalibrationOverdue =
    equipment.lastCalibration &&
    new Date(equipment.lastCalibration) <
      new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${equipment.name}" (${equipment.itemId})?\n\nThis action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    deleteEquipmentMutation.mutate(equipment.id, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-neutral-dark">
            {equipment.name}
          </DialogTitle>

          <DialogDescription>
            Equipment details and current status
          </DialogDescription>

          <Badge
            className={`mt-2 w-fit ${getStatusColor(
              equipment.status
            )}`}
          >
            {equipment.status}
          </Badge>
        </DialogHeader>

        {/* Equipment Details */}
        <div className="grid grid-cols-2 gap-4 py-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Equipment ID
            </p>
            <p className="text-sm font-mono text-neutral-dark font-bold">
              {equipment.itemId}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Category
            </p>
            <p className="text-sm text-neutral-dark">
              {equipment.category}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Faculty
            </p>
            <p className="text-sm text-neutral-dark">
              {equipment.faculty}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Location
            </p>
            <p className="text-sm text-neutral-dark">
              {equipment.location}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Available Units
            </p>
            <p className="text-sm font-mono text-neutral-dark font-bold">
              {equipment.currentStock}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Min Stock
            </p>
            <p className="text-sm font-mono text-neutral-dark">
              {equipment.minStock}
            </p>
          </div>

          {equipment.lastCalibration && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">
                Last Calibration
              </p>

              <div className="text-sm text-neutral-dark">
                {new Date(
                  equipment.lastCalibration
                ).toLocaleDateString()}

                {isCalibrationOverdue && (
                  <span className="ml-2 text-red-600 font-medium">
                    (Overdue)
                  </span>
                )}
              </div>
            </div>
          )}

          {equipment.custodian && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">
                Custodian
              </p>

              <p className="text-sm text-neutral-dark">
                {equipment.custodian}
              </p>
            </div>
          )}
        </div>

        {/* Maintenance Warning */}
        {equipment.status === 'MAINTENANCE' && (
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-sm text-orange-800">
              <span className="font-medium">
                ⚙ Scheduled for maintenance
              </span>
            </p>
          </div>
        )}

        {/* Calibration Warning */}
        {isCalibrationOverdue && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">
              <span className="font-medium">
                ⚠ Calibration overdue
              </span>{' '}
              - Schedule maintenance
            </p>
          </div>
        )}

        {/* Delete Error */}
        {deleteEquipmentMutation.isError && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">
              Failed to delete equipment. Please make sure you have
              permission to perform this action.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap justify-between gap-3 pt-4 border-t">
          {/* Delete */}
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteEquipmentMutation.isPending}
          >
            {deleteEquipmentMutation.isPending
              ? 'Deleting...'
              : 'Delete Equipment'}
          </Button>

          <div className="flex flex-wrap justify-end gap-3">
            {/* Close */}
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              disabled={deleteEquipmentMutation.isPending}
            >
              Close
            </Button>

            {/* Mark as Serviceable */}
            {equipment.status === 'MAINTENANCE' && (
              <Button className="btn-primary">
                Mark as Serviceable
              </Button>
            )}

            {/* Schedule Calibration */}
            {isCalibrationOverdue && (
              <Button className="btn-accent">
                Schedule Calibration
              </Button>
            )}

            {/* Request Equipment */}
            <Button className="btn-secondary">
              Request Equipment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

