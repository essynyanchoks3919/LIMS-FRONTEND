'use client';

import React, { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { useProcurement } from '@/lib/hooks/useProcurement';
import { Button } from '@/components/ui/button';

export default function CreateProcurementPage() {
  const router = useRouter();

  const { createOrderMutation } = useProcurement();

  const [vendorName, setVendorName] = useState('');
  const [itemsDescription, setItemsDescription] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [expectedDeliveryDate, setExpectedDeliveryDate] =
    useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setErrorMessage('');

    if (!vendorName.trim()) {
      setErrorMessage('Vendor name is required.');
      return;
    }

    if (!itemsDescription.trim()) {
      setErrorMessage('Items description is required.');
      return;
    }

    if (!totalAmount || Number(totalAmount) <= 0) {
      setErrorMessage(
        'Total amount must be greater than zero.'
      );
      return;
    }

    try {
      await createOrderMutation.mutateAsync({
        vendorName: vendorName.trim(),
        itemsDescription: itemsDescription.trim(),
        totalAmount: Number(totalAmount),
        expectedDeliveryDate:
          expectedDeliveryDate || undefined,
      });

      /*
       * Return to the procurement dashboard after
       * successful creation.
       */
      router.push('/procurement');
    } catch (error: any) {
      console.error(
        'Failed to create procurement order:',
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to create procurement order. Please try again.';

      setErrorMessage(message);
    }
  };

  return (
    <div className="p-6 bg-neutral-lighter min-h-screen">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/procurement"
            className="text-sm text-primary hover:underline"
          >
            ← Back to Procurement
          </Link>

          <h1 className="text-3xl font-bold text-neutral-dark mt-4">
            Create Procurement Order
          </h1>

          <p className="text-gray-600 mt-2">
            Create a new purchase order for laboratory supplies
            or equipment.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">

          {errorMessage && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-700">
                {errorMessage}
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Vendor */}
            <div>
              <label
                htmlFor="vendorName"
                className="block text-sm font-medium text-neutral-dark mb-2"
              >
                Vendor Name
              </label>

              <input
                id="vendorName"
                type="text"
                value={vendorName}
                onChange={(event) =>
                  setVendorName(event.target.value)
                }
                placeholder="Enter vendor or supplier name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={createOrderMutation.isPending}
              />
            </div>

            {/* Items */}
            <div>
              <label
                htmlFor="itemsDescription"
                className="block text-sm font-medium text-neutral-dark mb-2"
              >
                Items Description
              </label>

              <textarea
                id="itemsDescription"
                value={itemsDescription}
                onChange={(event) =>
                  setItemsDescription(event.target.value)
                }
                placeholder="Describe the items being procured"
                rows={5}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none resize-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={createOrderMutation.isPending}
              />
            </div>

            {/* Amount */}
            <div>
              <label
                htmlFor="totalAmount"
                className="block text-sm font-medium text-neutral-dark mb-2"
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
                placeholder="Enter total procurement amount"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                disabled={createOrderMutation.isPending}
              />
            </div>

            {/* Expected Delivery */}
            <div>
              <label
                htmlFor="expectedDeliveryDate"
                className="block text-sm font-medium text-neutral-dark mb-2"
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
                disabled={createOrderMutation.isPending}
              />
            </div>

            {/* Initial Status */}
            <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
              <p className="text-sm font-medium text-blue-800">
                Initial Status
              </p>

              <p className="text-sm text-blue-700 mt-1">
                New procurement orders are automatically created
                with <strong>PENDING</strong> status.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">

              <Link href="/procurement">
                <Button
                  type="button"
                  variant="outline"
                  disabled={createOrderMutation.isPending}
                >
                  Cancel
                </Button>
              </Link>

              <Button
                type="submit"
                className="btn-primary"
                disabled={createOrderMutation.isPending}
              >
                {createOrderMutation.isPending
                  ? 'Creating Order...'
                  : 'Create Order'}
              </Button>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}