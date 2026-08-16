'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Chemical } from '@/lib/types';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { useChemical } from '@/lib/hooks/useChemical';

interface ChemicalDetailModalProps {
  chemical: Chemical;
  isOpen: boolean;
  onClose: () => void;
}

export default function ChemicalDetailModal({
  chemical,
  isOpen,
  onClose,
}: ChemicalDetailModalProps) {
  const router = useRouter();

  const { deleteChemicalMutation } = useChemical();

  const [deleteError, setDeleteError] = useState('');

  /*
   * ============================================================
   * HAZARD COLOR
   * ============================================================
   */

  const getHazardColor = (hazard: string | undefined) => {
    if (!hazard || hazard === 'NONE') {
      return 'bg-gray-100 text-gray-800';
    }

    switch (hazard) {
      case 'CORROSIVE':
        return 'bg-orange-100 text-orange-800';

      case 'FLAMMABLE':
        return 'bg-yellow-100 text-yellow-800';

      case 'TOXIC_CARCINOGEN':
        return 'bg-red-100 text-red-800';

      case 'BSL_1':
        return 'bg-blue-100 text-blue-800';

      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  /*
   * ============================================================
   * EXPIRY CHECK
   * ============================================================
   */

  const isExpiring =
    !!chemical.expiryDate &&
    new Date(chemical.expiryDate) <=
      new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  /*
   * ============================================================
   * EDIT CHEMICAL
   * ============================================================
   */

  const handleEdit = () => {
    onClose();

    router.push(`/chemicals/edit/${chemical.id}`);
  };

  /*
   * ============================================================
   * DELETE CHEMICAL
   * ============================================================
   */

  const handleDelete = async () => {
    setDeleteError('');

    const confirmed = window.confirm(
      `Are you sure you want to delete "${chemical.name}"?\n\n` +
        `Chemical ID: ${chemical.itemId}\n\n` +
        `This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteChemicalMutation.mutateAsync(chemical.id);

      onClose();
    } catch (error: any) {
      console.error('Failed to delete chemical:', error);

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Failed to delete chemical. Please try again.';

      setDeleteError(message);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {chemical.name}
          </DialogTitle>

          <DialogDescription>
            {chemical.hazardClass && (
              <Badge
                className={`mt-2 ${getHazardColor(
                  chemical.hazardClass
                )}`}
              >
                {chemical.hazardClass}
              </Badge>
            )}
          </DialogDescription>
        </DialogHeader>

        {/* Delete Error */}
        {deleteError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-medium text-red-800">
              Unable to delete chemical
            </p>

            <p className="text-sm text-red-700 mt-1">
              {deleteError}
            </p>
          </div>
        )}

        {/* Chemical Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">

          {/* Chemical ID */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Chemical ID
            </p>

            <p className="text-sm font-mono text-neutral-dark font-bold">
              {chemical.itemId}
            </p>
          </div>

          {/* Chemical Name */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Chemical Name
            </p>

            <p className="text-sm text-neutral-dark font-medium">
              {chemical.name}
            </p>
          </div>

          {/* CAS Number */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              CAS Number
            </p>

            <p className="text-sm font-mono text-neutral-dark">
              {chemical.casNumber || 'N/A'}
            </p>
          </div>

          {/* Stock */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Stock Level
            </p>

            <p className="text-sm font-mono text-neutral-dark font-bold">
              {chemical.currentStock} {chemical.unit}
            </p>
          </div>

          {/* Minimum Stock */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Minimum Stock
            </p>

            <p className="text-sm font-mono text-neutral-dark">
              {chemical.minStock} {chemical.unit}
            </p>
          </div>

          {/* Unit */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Unit
            </p>

            <p className="text-sm text-neutral-dark">
              {chemical.unit}
            </p>
          </div>

          {/* Storage Temperature */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Storage Temperature
            </p>

            <p className="text-sm text-neutral-dark">
              {chemical.storageTemperature || 'Ambient'}
            </p>
          </div>

          {/* Location */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Location
            </p>

            <p className="text-sm text-neutral-dark">
              {chemical.location}
            </p>
          </div>

          {/* Expiry */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Expiry Date
            </p>

            <p
              className={`text-sm ${
                isExpiring
                  ? 'text-red-600 font-bold'
                  : 'text-neutral-dark'
              }`}
            >
              {chemical.expiryDate
                ? new Date(
                    chemical.expiryDate
                  ).toLocaleDateString()
                : 'N/A'}
            </p>
          </div>

          {/* Faculty */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Faculty
            </p>

            <p className="text-sm text-neutral-dark">
              {chemical.faculty}
            </p>
          </div>

          {/* Status */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">
              Status
            </p>

            <Badge variant="outline">
              {chemical.status || 'N/A'}
            </Badge>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <p className="text-xs font-medium text-gray-500 uppercase">
              Description
            </p>

            <p className="text-sm text-neutral-dark mt-1">
              {chemical.description || 'No description provided.'}
            </p>
          </div>
        </div>

        {/* HazMat Warning */}
        {chemical.hazardClass &&
          chemical.hazardClass !== 'NONE' && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-900">
                <span className="font-bold">
                  ⚠ HazMat Warning:
                </span>{' '}
                This is a hazardous material. SDS is required
                before use. Verify PPE and disposal procedures.
              </p>
            </div>
          )}

        {/* Expiry Warning */}
        {isExpiring && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-900">
              <span className="font-bold">
                ⚠ Expiring Soon:
              </span>{' '}
              Schedule disposal within 30 days.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap justify-between gap-3 pt-4 border-t">

          {/* CRUD Actions */}
          <div className="flex gap-3">

            <Button
              onClick={handleEdit}
              className="btn-primary"
              disabled={deleteChemicalMutation.isPending}
            >
              Edit Chemical
            </Button>

            <Button
              onClick={handleDelete}
              variant="destructive"
              disabled={deleteChemicalMutation.isPending}
            >
              {deleteChemicalMutation.isPending
                ? 'Deleting...'
                : 'Delete Chemical'}
            </Button>

          </div>

          {/* Other Actions */}
          <div className="flex gap-3">

            <Button
              onClick={onClose}
              variant="outline"
              disabled={deleteChemicalMutation.isPending}
            >
              Close
            </Button>

            <Button
              className="btn-secondary"
              disabled={deleteChemicalMutation.isPending}
            >
              View SDS
            </Button>

            <Button
              className="btn-primary"
              disabled={deleteChemicalMutation.isPending}
            >
              Request Item
            </Button>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

