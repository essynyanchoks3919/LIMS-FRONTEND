'use client';

import React, { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useChemical } from '@/lib/hooks/useChemical';

const FACULTIES = [
'HEALTH_SCIENCES',
'ENGINEERING',
'EDUCATION',
];

const HAZARD_CLASSES = [
'NONE',
'CORROSIVE',
'FLAMMABLE',
'TOXIC_CARCINOGEN',
'BSL_1',
];

const STATUSES = [
'OK',
'LOW',
'OUT',
'EXPIRING',
];

export default function CreateChemicalPage() {
const router = useRouter();

const { createChemicalMutation } = useChemical();

const [formData, setFormData] = useState({
itemId: '',
name: '',
faculty: '',
casNumber: '',
currentStock: '',
unit: '',
minStock: '',
location: '',
storageTemperature: '',
expiryDate: '',
hazardClass: 'NONE',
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

const handleSubmit = async (
e: FormEvent<HTMLFormElement>
) => {
e.preventDefault();


setErrorMessage('');

if (!formData.itemId.trim()) {
  setErrorMessage('Chemical ID is required.');
  return;
}

if (!formData.name.trim()) {
  setErrorMessage('Chemical name is required.');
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

if (!formData.unit.trim()) {
  setErrorMessage('Unit is required.');
  return;
}

if (formData.minStock === '') {
  setErrorMessage('Minimum stock is required.');
  return;
}

if (!formData.location.trim()) {
  setErrorMessage('Location is required.');
  return;
}

const currentStock = Number(
  formData.currentStock
);

const minStock = Number(
  formData.minStock
);

if (currentStock < 0) {
  setErrorMessage(
    'Current stock cannot be negative.'
  );
  return;
}

if (minStock < 0) {
  setErrorMessage(
    'Minimum stock cannot be negative.'
  );
  return;
}

try {
  await createChemicalMutation.mutateAsync({
    itemId: formData.itemId.trim(),
    name: formData.name.trim(),
    faculty: formData.faculty,

    casNumber:
      formData.casNumber.trim() ||
      undefined,

    currentStock,

    unit: formData.unit.trim(),

    minStock,

    location:
      formData.location.trim(),

    storageTemperature:
      formData.storageTemperature.trim() ||
      undefined,

    expiryDate:
      formData.expiryDate ||
      undefined,

    hazardClass:
      formData.hazardClass ||
      undefined,

    status:
      formData.status ||
      undefined,

    description:
      formData.description.trim() ||
      undefined,
  });

  router.push('/chemicals');
} catch (error: any) {
  console.error(
    'Failed to create chemical:',
    error
  );

  const message =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    'Failed to create chemical. Please try again.';

  setErrorMessage(message);
}


};

return ( <div className="min-h-screen bg-gray-50 p-6"> <div className="max-w-4xl mx-auto">


    {/* Header */}
    <div className="mb-6">

      <Link
        href="/chemicals"
        className="text-sm text-blue-600 hover:text-blue-800"
      >
        ← Back to Chemicals
      </Link>

      <div className="mt-4">

        <h1 className="text-2xl font-bold text-neutral-dark">
          Add Chemical
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          Add a new chemical to the laboratory inventory.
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

        {/* Chemical Information */}
        <div className="mb-8">

          <h2 className="text-lg font-semibold text-neutral-dark mb-4">
            Chemical Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Chemical ID */}
            <div>
              <label
                htmlFor="itemId"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Chemical ID *
              </label>

              <input
                id="itemId"
                name="itemId"
                type="text"
                value={formData.itemId}
                onChange={handleChange}
                placeholder="e.g. CH-001"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
              />
            </div>

            {/* Chemical Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Chemical Name *
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Ethanol"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
              />
            </div>

            {/* CAS Number */}
            <div>
              <label
                htmlFor="casNumber"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                CAS Number
              </label>

              <input
                id="casNumber"
                name="casNumber"
                type="text"
                value={formData.casNumber}
                onChange={handleChange}
                placeholder="e.g. 64-17-5"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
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
                disabled={
                  createChemicalMutation.isPending
                }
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
                disabled={
                  createChemicalMutation.isPending
                }
              />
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
                placeholder="e.g. Litres, mL, kg"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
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
                disabled={
                  createChemicalMutation.isPending
                }
              />
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Storage Location *
              </label>

              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Chemical Store A"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
              />
            </div>

          </div>
        </div>

        {/* Storage & Safety */}
        <div className="mb-8">

          <h2 className="text-lg font-semibold text-neutral-dark mb-4">
            Storage & Safety
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Storage Temperature */}
            <div>
              <label
                htmlFor="storageTemperature"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Storage Temperature
              </label>

              <input
                id="storageTemperature"
                name="storageTemperature"
                type="text"
                value={formData.storageTemperature}
                onChange={handleChange}
                placeholder="e.g. 2-8°C or Ambient"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
              />
            </div>

            {/* Expiry Date */}
            <div>
              <label
                htmlFor="expiryDate"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Expiry Date
              </label>

              <input
                id="expiryDate"
                name="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
              />
            </div>

            {/* Hazard Class */}
            <div>
              <label
                htmlFor="hazardClass"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Hazard Class
              </label>

              <select
                id="hazardClass"
                name="hazardClass"
                value={formData.hazardClass}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={
                  createChemicalMutation.isPending
                }
              >
                {HAZARD_CLASSES.map(
                  (hazardClass) => (
                    <option
                      key={hazardClass}
                      value={hazardClass}
                    >
                      {hazardClass}
                    </option>
                  )
                )}
              </select>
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
                disabled={
                  createChemicalMutation.isPending
                }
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
            placeholder="Enter additional information about this chemical..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            disabled={
              createChemicalMutation.isPending
            }
          />

        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-5">

          <Link
            href="/chemicals"
            className="rounded-md border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={
              createChemicalMutation.isPending
            }
            className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createChemicalMutation.isPending
              ? 'Creating Chemical...'
              : 'Create Chemical'}
          </button>

        </div>

      </form>
    </div>
  </div>
</div>
);
}
