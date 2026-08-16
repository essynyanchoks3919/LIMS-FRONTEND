'use client';

import React, { useEffect, useState } from 'react';

import { ProcurementOrder } from '@/lib/types';
import {
  useProcurement,
  UpdateProcurementOrderRequest,
} from '@/lib/hooks/useProcurement';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProcurementDetailModalProps {
  order: ProcurementOrder;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProcurementDetailModal({
  order,
  isOpen,
  onClose,
}: ProcurementDetailModalProps) {
  const { updateOrderMutation } = useProcurement();

  const [isEditing, setIsEditing] = useState(false);

  const [vendorName, setVendorName] = useState('');
  const [itemsDescription, setItemsDescription] =
    useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [expectedDeliveryDate, setExpectedDeliveryDate] =
    useState('');

  const [errorMessage, setErrorMessage] = useState('');

  /**
   * Populate the edit form whenever the order changes.
   */
  useEffect(() => {
    setVendorName(order.vendorName || '');
    setItemsDescription(order.itemsDescription || '');

    setTotalAmount(
      order.totalAmount !== undefined
        ? String(order.totalAmount)
        : ''
    );

    setExpectedDeliveryDate(
      order.expectedDeliveryDate || ''
    );

    setIsEditing(false);
    setErrorMessage('');
  }, [order]);

  /**
   * Status badge colors.
   */
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';

      case 'APPROVED':
        return 'bg-blue-100 text-blue-800';

      case 'DELIVERED':
        return 'bg-green-100 text-green-800';

      case 'CANCELLED':
        return 'bg-red-100 text-red-800';

      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  /**
   * Calculate days until expected delivery.
   */
  const getDaysUntilDelivery = () => {
    if (!order.expectedDeliveryDate) {
      return null;
    }

    const today = new Date();

    const delivery = new Date(
      order.expectedDeliveryDate
    );

    return Math.ceil(
      (delivery.getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)
    );
  };

  /**
   * PENDING and APPROVED orders can be edited.
   */
  const canEdit =
    order.status === 'PENDING' ||
    order.status === 'APPROVED';

  /**
   * Save edited order.
   */
  const handleSave = async () => {
    setErrorMessage('');

    if (!vendorName.trim()) {
      setErrorMessage('Vendor name is required.');
      return;
    }

    if (!itemsDescription.trim()) {
      setErrorMessage(
        'Items description is required.'
      );
      return;
    }

    const amount = Number(totalAmount);

    if (!totalAmount || amount <= 0) {
      setErrorMessage(
        'Total amount must be greater than zero.'
      );
      return;
    }

    const data: UpdateProcurementOrderRequest = {
      vendorName: vendorName.trim(),
      itemsDescription: itemsDescription.trim(),
      totalAmount: amount,
      status: order.status,
      expectedDeliveryDate:
        expectedDeliveryDate || undefined,
    };

    try {
      await updateOrderMutation.mutateAsync({
        id: order.id,
        data,
      });

      setIsEditing(false);
    } catch (error: any) {
      console.error(
        'Failed to update procurement order:',
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to update procurement order. Please try again.';

      setErrorMessage(message);
    }
  };

  /**
   * Approve a PENDING order.
   */
  const handleApprove = async () => {
    setErrorMessage('');

    try {
      await updateOrderMutation.mutateAsync({
        id: order.id,
        data: {
          vendorName: order.vendorName,
          itemsDescription: order.itemsDescription,
          totalAmount: order.totalAmount,
          status: 'APPROVED',
          expectedDeliveryDate:
            order.expectedDeliveryDate,
        },
      });

      onClose();
    } catch (error: any) {
      console.error(
        'Failed to approve procurement order:',
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to approve procurement order. Please try again.';

      setErrorMessage(message);
    }
  };

  /**
   * Mark an APPROVED order as DELIVERED.
   */
  const handleMarkDelivered = async () => {
    setErrorMessage('');

    try {
      await updateOrderMutation.mutateAsync({
        id: order.id,
        data: {
          vendorName: order.vendorName,
          itemsDescription: order.itemsDescription,
          totalAmount: order.totalAmount,
          status: 'DELIVERED',
          expectedDeliveryDate:
            order.expectedDeliveryDate,
          actualDeliveryDate:
            new Date().toISOString().split('T')[0],
        },
      });

      onClose();
    } catch (error: any) {
      console.error(
        'Failed to mark procurement order as delivered:',
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to mark order as delivered. Please try again.';

      setErrorMessage(message);
    }
  };

  /**
   * Cancel an APPROVED order.
   */
  const handleCancelOrder = async () => {
    setErrorMessage('');

    const confirmed = window.confirm(
      'Are you sure you want to cancel this procurement order?'
    );

    if (!confirmed) {
      return;
    }

    try {
      await updateOrderMutation.mutateAsync({
        id: order.id,
        data: {
          vendorName: order.vendorName,
          itemsDescription: order.itemsDescription,
          totalAmount: order.totalAmount,
          status: 'CANCELLED',
          expectedDeliveryDate:
            order.expectedDeliveryDate,
        },
      });

      onClose();
    } catch (error: any) {
      console.error(
        'Failed to cancel procurement order:',
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to cancel procurement order. Please try again.';

      setErrorMessage(message);
    }
  };

  /**
   * Restore original values and exit edit mode.
   */
  const handleCancelEdit = () => {
    setVendorName(order.vendorName || '');
    setItemsDescription(order.itemsDescription || '');

    setTotalAmount(
      order.totalAmount !== undefined
        ? String(order.totalAmount)
        : ''
    );

    setExpectedDeliveryDate(
      order.expectedDeliveryDate || ''
    );

    setErrorMessage('');
    setIsEditing(false);
  };

  const daysUntilDelivery =
    getDaysUntilDelivery();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setIsEditing(false);
          setErrorMessage('');
          onClose();
        }
      }}
    >
      <DialogContent className="max-w-2xl">

        {/* Header */}
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {order.poNumber}
          </DialogTitle>

          <DialogDescription>
            <Badge
              className={`mt-2 ${getStatusColor(
                order.status
              )}`}
            >
              {order.status}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        {/* Error message */}
        {errorMessage && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-700">
              {errorMessage}
            </p>
          </div>
        )}

        {isEditing ? (
          /*
           * ============================
           * EDIT MODE
           * ============================
           */
          <div className="space-y-5 py-4">

            {/* Vendor */}
            <div>
              <label
                htmlFor="vendorName"
                className="block text-xs font-medium text-gray-500 uppercase mb-2"
              >
                Vendor
              </label>

              <input
                id="vendorName"
                type="text"
                value={vendorName}
                onChange={(event) =>
                  setVendorName(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={
                  updateOrderMutation.isPending
                }
              />
            </div>

            {/* Items */}
            <div>
              <label
                htmlFor="itemsDescription"
                className="block text-xs font-medium text-gray-500 uppercase mb-2"
              >
                Items
              </label>

              <textarea
                id="itemsDescription"
                value={itemsDescription}
                onChange={(event) =>
                  setItemsDescription(
                    event.target.value
                  )
                }
                rows={5}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none resize-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={
                  updateOrderMutation.isPending
                }
              />
            </div>

            {/* Amount */}
            <div>
              <label
                htmlFor="totalAmount"
                className="block text-xs font-medium text-gray-500 uppercase mb-2"
              >
                Total Amount (KES)
              </label>

              <input
                id="totalAmount"
                type="number"
                min="0.01"
                step="0.01"
                value={totalAmount}
                onChange={(event) =>
                  setTotalAmount(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={
                  updateOrderMutation.isPending
                }
              />
            </div>

            {/* Expected delivery */}
            <div>
              <label
                htmlFor="expectedDeliveryDate"
                className="block text-xs font-medium text-gray-500 uppercase mb-2"
              >
                Expected Delivery Date
              </label>

              <input
                id="expectedDeliveryDate"
                type="date"
                value={expectedDeliveryDate}
                onChange={(event) =>
                  setExpectedDeliveryDate(
                    event.target.value
                  )
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={
                  updateOrderMutation.isPending
                }
              />
            </div>
          </div>
        ) : (
          /*
           * ============================
           * VIEW MODE
           * ============================
           */
          <>
            <div className="grid grid-cols-2 gap-4 py-4">

              {/* Vendor */}
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase">
                  Vendor
                </p>

                <p className="text-sm text-neutral-dark font-medium">
                  {order.vendorName}
                </p>
              </div>

              {/* Amount */}
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase">
                  Total Amount
                </p>

                <p className="text-sm text-secondary font-bold">
                  KES{' '}
                  {order.totalAmount.toLocaleString()}
                </p>
              </div>

              {/* Order date */}
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase">
                  Order Date
                </p>

                <p className="text-sm text-neutral-dark">
                  {new Date(
                    order.orderDate
                  ).toLocaleDateString()}
                </p>
              </div>

              {/* Expected delivery */}
              {order.expectedDeliveryDate && (
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Expected Delivery
                  </p>

                  <div className="text-sm text-neutral-dark">
                    {new Date(
                      order.expectedDeliveryDate
                    ).toLocaleDateString()}

                    {daysUntilDelivery !== null && (
                      <span className="text-xs text-gray-500 ml-2">
                        ({daysUntilDelivery} days)
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Items */}
            <div className="mb-4">
              <p className="text-xs font-medium text-gray-500 uppercase mb-2">
                Items
              </p>

              <div className="bg-gray-50 p-4 rounded-lg text-sm text-neutral-dark">
                {order.itemsDescription}
              </div>
            </div>

            {/* Delivery information */}
            {order.actualDeliveryDate && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <span className="font-medium">
                    Delivered:
                  </span>{' '}
                  {new Date(
                    order.actualDeliveryDate
                  ).toLocaleDateString()}
                </p>
              </div>
            )}
          </>
        )}

        {/* Footer */}
        <div className="flex flex-wrap justify-end gap-3 pt-4 border-t">

          {isEditing ? (
            <>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancelEdit}
                disabled={
                  updateOrderMutation.isPending
                }
              >
                Cancel
              </Button>

              <Button
                type="button"
                className="btn-primary"
                onClick={handleSave}
                disabled={
                  updateOrderMutation.isPending
                }
              >
                {updateOrderMutation.isPending
                  ? 'Saving...'
                  : 'Save Changes'}
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={onClose}
                disabled={
                  updateOrderMutation.isPending
                }
              >
                Close
              </Button>

              {/* Edit */}
              {canEdit && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setErrorMessage('');
                    setIsEditing(true);
                  }}
                  disabled={
                    updateOrderMutation.isPending
                  }
                >
                  Edit Order
                </Button>
              )}

              {/* Approve */}
              {order.status === 'PENDING' && (
                <Button
                  className="btn-primary"
                  onClick={handleApprove}
                  disabled={
                    updateOrderMutation.isPending
                  }
                >
                  {updateOrderMutation.isPending
                    ? 'Approving...'
                    : 'Approve Order'}
                </Button>
              )}

              {/* Approved actions */}
              {order.status === 'APPROVED' && (
                <>
                  <Button
                    variant="outline"
                    onClick={handleCancelOrder}
                    disabled={
                      updateOrderMutation.isPending
                    }
                    className="border-red-300 text-red-600 hover:bg-red-50"
                  >
                    {updateOrderMutation.isPending
                      ? 'Processing...'
                      : 'Cancel Order'}
                  </Button>

                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={handleMarkDelivered}
                    disabled={
                      updateOrderMutation.isPending
                    }
                  >
                    {updateOrderMutation.isPending
                      ? 'Processing...'
                      : 'Mark as Delivered'}
                  </Button>
                </>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}