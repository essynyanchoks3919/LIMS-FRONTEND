'use client';

import React, { FormEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import { useInventory } from '@/lib/hooks/useInventory';
import { useRequests } from '@/lib/hooks/useRequests';
import { InventoryItem } from '@/lib/types';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

interface RequestFormProps {
  onSuccess?: () => void;
}

export default function RequestForm({
  onSuccess,
}: RequestFormProps) {
  const router = useRouter();

  const { getAllItems } = useInventory();
  const { createRequestMutation } = useRequests();

  const inventoryQuery = getAllItems();

  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [projectName, setProjectName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [duration, setDuration] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  /*
   * ------------------------------------------------------------
   * AVAILABLE INVENTORY
   * ------------------------------------------------------------
   *
   * We sort items alphabetically to make the selector easier
   * to use.
   */

  const inventoryItems = useMemo(() => {
    return [...(inventoryQuery.data || [])].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, [inventoryQuery.data]);

  /*
   * ------------------------------------------------------------
   * SELECTED ITEM
   * ------------------------------------------------------------
   */

  const selectedItem: InventoryItem | undefined =
    inventoryItems.find((item) => item.itemId === itemId);

  /*
   * ------------------------------------------------------------
   * SUBMIT
   * ------------------------------------------------------------
   */

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage('');

    /*
     * Validate item.
     */

    if (!itemId) {
      setErrorMessage('Please select an inventory item.');
      return;
    }

    /*
     * Validate quantity.
     */

    const parsedQuantity = Number(quantity);

    if (!quantity || !Number.isInteger(parsedQuantity)) {
      setErrorMessage('Please enter a valid whole-number quantity.');
      return;
    }

    if (parsedQuantity < 1) {
      setErrorMessage('Quantity must be at least 1.');
      return;
    }

    /*
     * Validate project/activity.
     */

    if (!projectName.trim()) {
      setErrorMessage(
        'Please enter the project or activity name.'
      );
      return;
    }

    /*
     * ----------------------------------------------------------
     * CREATE REQUEST
     * ----------------------------------------------------------
     */

    createRequestMutation.mutate(
      {
        itemId,
        quantity: parsedQuantity,
        projectName: projectName.trim(),
        purpose: purpose.trim() || undefined,
        duration: duration.trim() || undefined,
      },
      {
        onSuccess: () => {
          if (onSuccess) {
            onSuccess();
          } else {
            router.push('/requests');
          }
        },

        onError: (error: any) => {
          const message =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            'Failed to create request. Please try again.';

          setErrorMessage(message);
        },
      }
    );
  };

  /*
   * ------------------------------------------------------------
   * LOADING INVENTORY
   * ------------------------------------------------------------
   */

  if (inventoryQuery.isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner className="h-8 w-8 text-primary" />
      </div>
    );
  }

  /*
   * ------------------------------------------------------------
   * INVENTORY ERROR
   * ------------------------------------------------------------
   */

  if (inventoryQuery.isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <p className="font-medium text-red-700">
          Unable to load inventory items.
        </p>

        <p className="mt-1 text-sm text-red-600">
          Please refresh the page and try again.
        </p>
      </div>
    );
  }

  /*
   * ------------------------------------------------------------
   * FORM
   * ------------------------------------------------------------
   */

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {errorMessage && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-700">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Inventory Item */}

      <div>
        <label
          htmlFor="itemId"
          className="mb-2 block text-sm font-medium text-neutral-dark"
        >
          Laboratory Item
          <span className="text-red-500 ml-1">*</span>
        </label>

        <select
          id="itemId"
          value={itemId}
          onChange={(event) => setItemId(event.target.value)}
          disabled={createRequestMutation.isPending}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-neutral-dark shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-gray-100"
        >
          <option value="">
            Select an inventory item
          </option>

          {inventoryItems.map((item) => (
            <option
              key={item.id}
              value={item.itemId}
            >
              {item.name} — {item.itemId} — Stock: {item.currentStock}{' '}
              {item.unit}
            </option>
          ))}
        </select>

        {selectedItem && (
          <div className="mt-2 rounded-lg bg-gray-50 p-3 text-sm">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div>
                <p className="text-xs text-gray-500">
                  Item ID
                </p>
                <p className="font-mono font-medium text-neutral-dark">
                  {selectedItem.itemId}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Category
                </p>
                <p className="font-medium text-neutral-dark">
                  {selectedItem.category}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Current Stock
                </p>
                <p className="font-medium text-neutral-dark">
                  {selectedItem.currentStock}{' '}
                  {selectedItem.unit}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quantity */}

      <div>
        <label
          htmlFor="quantity"
          className="mb-2 block text-sm font-medium text-neutral-dark"
        >
          Quantity
          <span className="text-red-500 ml-1">*</span>
        </label>

        <Input
          id="quantity"
          type="number"
          min="1"
          step="1"
          value={quantity}
          onChange={(event) =>
            setQuantity(event.target.value)
          }
          placeholder="Enter quantity"
          disabled={createRequestMutation.isPending}
        />

        {selectedItem && (
          <p className="mt-1 text-xs text-gray-500">
            Unit: {selectedItem.unit}
          </p>
        )}
      </div>

      {/* Project / Activity */}

      <div>
        <label
          htmlFor="projectName"
          className="mb-2 block text-sm font-medium text-neutral-dark"
        >
          Project / Activity
          <span className="text-red-500 ml-1">*</span>
        </label>

        <Input
          id="projectName"
          type="text"
          value={projectName}
          onChange={(event) =>
            setProjectName(event.target.value)
          }
          placeholder="e.g. Water Quality Research"
          disabled={createRequestMutation.isPending}
        />

        <p className="mt-1 text-xs text-gray-500">
          Enter the project, practical, research activity, or
          other activity associated with this request.
        </p>
      </div>

      {/* Purpose */}

      <div>
        <label
          htmlFor="purpose"
          className="mb-2 block text-sm font-medium text-neutral-dark"
        >
          Purpose
        </label>

        <textarea
          id="purpose"
          value={purpose}
          onChange={(event) =>
            setPurpose(event.target.value)
          }
          placeholder="Explain why this item is required..."
          rows={4}
          disabled={createRequestMutation.isPending}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-neutral-dark shadow-sm outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-gray-100"
        />
      </div>

      {/* Duration */}

      <div>
        <label
          htmlFor="duration"
          className="mb-2 block text-sm font-medium text-neutral-dark"
        >
          Duration
        </label>

        <Input
          id="duration"
          type="text"
          value={duration}
          onChange={(event) =>
            setDuration(event.target.value)
          }
          placeholder="e.g. 2 weeks"
          disabled={createRequestMutation.isPending}
        />

        <p className="mt-1 text-xs text-gray-500">
          Specify how long the item is expected to be required.
        </p>
      </div>

      {/* Buttons */}

      <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/requests')}
          disabled={createRequestMutation.isPending}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          className="btn-primary"
          disabled={
            createRequestMutation.isPending ||
            inventoryItems.length === 0
          }
        >
          {createRequestMutation.isPending && (
            <LoadingSpinner className="mr-2 h-4 w-4" />
          )}

          {createRequestMutation.isPending
            ? 'Submitting...'
            : 'Submit Request'}
        </Button>
      </div>
    </form>
  );
}