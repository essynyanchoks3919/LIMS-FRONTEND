'use client';

import React, { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEquipment } from '@/lib/hooks/useEquipment';

const FACULTIES = [
  'HEALTH_SCIENCES',
  'ENGINEERING',
  'EDUCATION',
];

const STATUSES = [
  'OK',
  'MAINTENANCE',
  'LOW',
  'OUT',
  'EXPIRING',
];

export default function CreateEquipmentPage() {
  const router = useRouter();

  const { createEquipmentMutation } = useEquipment();

  const [formData, setFormData] = useState({
    itemId: '',
    name: '',
    faculty: '',
    currentStock: '',
    unit: '',
    minStock: '',
    location: '',
    lastCalibration: '',
    custodian: '',
    status: 'OK',
    description: '',
  });

  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrorMessage('');

    if (!formData.itemId.trim()) {
      setErrorMessage('Equipment ID is required.');
      return;
    }

    if (!formData.name.trim()) {
      setErrorMessage('Equipment name is required.');
      return;
    }

    if (!formData.faculty) {
      setErrorMessage('Please select a faculty.');
      return;
    }

    if (formData.currentStock === '') {
      setErrorMessage('Current stock is required.');
      return;
    }

    if (formData.unit.trim() === '') {
      setErrorMessage('Unit is required.');
      return;
    }

    if (formData.minStock === '') {
      setErrorMessage('Minimum stock is required.');
      return;
    }

    if (formData.location.trim() === '') {
      setErrorMessage('Location is required.');
      return;
    }

    const currentStock = Number(formData.currentStock);
    const minStock = Number(formData.minStock);

    if (currentStock < 0) {
      setErrorMessage('Current stock cannot be negative.');
      return;
    }

    if (minStock < 0) {
      setErrorMessage('Minimum stock cannot be negative.');
      return;
    }

    try {
      await createEquipmentMutation.mutateAsync({
        itemId: formData.itemId.trim(),
        name: formData.name.trim(),
        faculty: formData.faculty,
        currentStock,
        unit: formData.unit.trim(),
        minStock,
        location: formData.location.trim(),
        lastCalibration:
          formData.lastCalibration || undefined,
        custodian:
          formData.custodian.trim() || undefined,
        status: formData.status || undefined,
        description:
          formData.description.trim() || undefined,
      });

      router.push('/equipment');
    } catch (error: any) {
      console.error('Failed to create equipment:', error);

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Failed to create equipment. Please try again.';

      setErrorMessage(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <Link
            href="/equipment"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            ← Back to Equipment
          </Link>

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-neutral-dark">
              Add Equipment
            </h1>

            <p className="mt-1 text-sm text-gray-600">
              Add new laboratory equipment to the inventory.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">

          {errorMessage && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-700">
                {errorMessage}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Basic Information */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-dark mb-4">
                Equipment Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Equipment ID */}
                <div>
                  <label
                    htmlFor="itemId"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Equipment ID *
                  </label>

                  <input
                    id="itemId"
                    name="itemId"
                    type="text"
                    value={formData.itemId}
                    onChange={handleChange}
                    placeholder="e.g. EQ-001"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

                {/* Equipment Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Equipment Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Laboratory Microscope"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

                {/* Faculty */}
                <div>
                  <label
                    htmlFor="faculty"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Faculty *
                  </label>

                  <select
                    id="faculty"
                    name="faculty"
                    value={formData.faculty}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  >
                    <option value="">
                      Select Faculty
                    </option>

                    {FACULTIES.map((faculty) => (
                      <option
                        key={faculty}
                        value={faculty}
                      >
                        {faculty.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Unit */}
                <div>
                  <label
                    htmlFor="unit"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Unit *
                  </label>

                  <input
                    id="unit"
                    name="unit"
                    type="text"
                    value={formData.unit}
                    onChange={handleChange}
                    placeholder="e.g. Units"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

              </div>
            </div>

            {/* Stock Information */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-dark mb-4">
                Stock Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Current Stock */}
                <div>
                  <label
                    htmlFor="currentStock"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Current Stock *
                  </label>

                  <input
                    id="currentStock"
                    name="currentStock"
                    type="number"
                    min="0"
                    value={formData.currentStock}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

                {/* Minimum Stock */}
                <div>
                  <label
                    htmlFor="minStock"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Minimum Stock *
                  </label>

                  <input
                    id="minStock"
                    name="minStock"
                    type="number"
                    min="0"
                    value={formData.minStock}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

                {/* Location */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Location *
                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Biology Laboratory"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

              </div>
            </div>

            {/* Calibration and Maintenance */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-dark mb-4">
                Calibration & Maintenance
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Last Calibration */}
                <div>
                  <label
                    htmlFor="lastCalibration"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Last Calibration
                  </label>

                  <input
                    id="lastCalibration"
                    name="lastCalibration"
                    type="date"
                    value={formData.lastCalibration}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

                {/* Status */}
                <div>
                  <label
                    htmlFor="status"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Status
                  </label>

                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  >
                    {STATUSES.map((status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Custodian */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="custodian"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Custodian
                  </label>

                  <input
                    id="custodian"
                    name="custodian"
                    type="text"
                    value={formData.custodian}
                    onChange={handleChange}
                    placeholder="e.g. Laboratory Technician"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={createEquipmentMutation.isPending}
                  />
                </div>

              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter additional information about this equipment..."
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                disabled={createEquipmentMutation.isPending}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-5">

              <Link
                href="/equipment"
                className="rounded-md border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={createEquipmentMutation.isPending}
                className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {createEquipmentMutation.isPending
                  ? 'Creating Equipment...'
                  : 'Create Equipment'}
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

