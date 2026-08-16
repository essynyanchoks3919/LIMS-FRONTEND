'use client';

import React, { FormEvent, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useChemical } from '@/lib/hooks/useChemical';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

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
  'MAINTENANCE',
];

export default function EditChemicalPage() {
  const router = useRouter();
  const params = useParams();

  const chemicalId = params?.id as string;

  const {
    getChemicalById,
    updateChemicalMutation,
  } = useChemical();

  const chemicalQuery = getChemicalById(chemicalId);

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
  const [successMessage, setSuccessMessage] = useState('');

  /*
   * ============================================================
   * LOAD CHEMICAL INTO FORM
   * ============================================================
   */

  useEffect(() => {
    if (!chemicalQuery.data) {
      return;
    }

    const chemical = chemicalQuery.data;

    setFormData({
      itemId: chemical.itemId || '',
      name: chemical.name || '',
      faculty: chemical.faculty || '',
      casNumber: chemical.casNumber || '',
      currentStock:
        chemical.currentStock !== undefined &&
        chemical.currentStock !== null
          ? String(chemical.currentStock)
          : '',
      unit: chemical.unit || '',
      minStock:
        chemical.minStock !== undefined &&
        chemical.minStock !== null
          ? String(chemical.minStock)
          : '',
      location: chemical.location || '',
      storageTemperature:
        chemical.storageTemperature || '',
      expiryDate: chemical.expiryDate || '',
      hazardClass: chemical.hazardClass || 'NONE',
      status: chemical.status || 'OK',
      description: chemical.description || '',
    });
  }, [chemicalQuery.data]);

  /*
   * ============================================================
   * HANDLE INPUT CHANGES
   * ============================================================
   */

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

    if (successMessage) {
      setSuccessMessage('');
    }
  };

  /*
   * ============================================================
   * HANDLE UPDATE
   * ============================================================
   */

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setErrorMessage('');
    setSuccessMessage('');

    /*
     * ----------------------------------------------------------
     * FRONTEND VALIDATION
     * ----------------------------------------------------------
     */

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

    const currentStock = Number(formData.currentStock);
    const minStock = Number(formData.minStock);

    if (Number.isNaN(currentStock)) {
      setErrorMessage('Current stock must be a valid number.');
      return;
    }

    if (Number.isNaN(minStock)) {
      setErrorMessage('Minimum stock must be a valid number.');
      return;
    }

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

    /*
     * ----------------------------------------------------------
     * UPDATE CHEMICAL
     * ----------------------------------------------------------
     */

    try {
      await updateChemicalMutation.mutateAsync({
        id: chemicalId,

        data: {
          itemId: formData.itemId.trim(),
          name: formData.name.trim(),
          faculty: formData.faculty as any,

          casNumber:
            formData.casNumber.trim() || undefined,

          currentStock,

          unit: formData.unit.trim(),

          minStock,

          location: formData.location.trim(),

          storageTemperature:
            formData.storageTemperature.trim() ||
            undefined,

          expiryDate:
            formData.expiryDate || undefined,

          hazardClass:
            formData.hazardClass as any,

          status:
            formData.status as any,

          description:
            formData.description.trim() ||
            undefined,
        },
      });

      setSuccessMessage(
        'Chemical updated successfully.'
      );

      /*
       * Give the user a moment to see the success
       * message before returning to the chemicals list.
       */

      setTimeout(() => {
        router.push('/chemicals');
      }, 800);
    } catch (error: any) {
      console.error(
        'Failed to update chemical:',
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Failed to update chemical. Please try again.';

      setErrorMessage(message);
    }
  };

  /*
   * ============================================================
   * LOADING STATE
   * ============================================================
   */

  if (
    chemicalQuery.isLoading ||
    !chemicalQuery.data
  ) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner className="h-10 w-10 text-teal-500" />

          <p className="text-sm text-gray-600">
            Loading chemical information...
          </p>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * ERROR LOADING CHEMICAL
   * ============================================================
   */

  if (chemicalQuery.isError) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">

          <Link
            href="/chemicals"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            ← Back to Chemicals
          </Link>

          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-6">
            <h2 className="text-lg font-semibold text-red-800">
              Failed to load chemical
            </h2>

            <p className="mt-2 text-sm text-red-700">
              The requested chemical could not be loaded.
              Please try again.
            </p>

            <button
              type="button"
              onClick={() => chemicalQuery.refetch()}
              className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * PAGE
   * ============================================================
   */

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* ======================================================
            HEADER
            ====================================================== */}

        <div className="mb-6">

          <Link
            href="/chemicals"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            ← Back to Chemicals
          </Link>

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-neutral-dark">
              Edit Chemical
            </h1>

            <p className="mt-1 text-sm text-gray-600">
              Update the information for{' '}
              <span className="font-medium">
                {chemicalQuery.data.name}
              </span>
              .
            </p>
          </div>

        </div>

        {/* ======================================================
            FORM CARD
            ====================================================== */}

        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">

          {/* Error */}
          {errorMessage && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-medium text-red-800">
                Unable to update chemical
              </p>

              <p className="text-sm text-red-700 mt-1">
                {errorMessage}
              </p>
            </div>
          )}

          {/* Success */}
          {successMessage && (
            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-medium text-green-800">
                {successMessage}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* ==================================================
                BASIC INFORMATION
                ================================================== */}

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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    placeholder="e.g. Hydrochloric Acid"
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    placeholder="e.g. 7647-01-0"
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    placeholder="e.g. Litres"
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

              </div>
            </div>

            {/* ==================================================
                STOCK INFORMATION
                ================================================== */}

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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    placeholder="e.g. Chemistry Laboratory"
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

              </div>
            </div>

            {/* ==================================================
                STORAGE & EXPIRY
                ================================================== */}

            <div className="mb-8">

              <h2 className="text-lg font-semibold text-neutral-dark mb-4">
                Storage & Expiry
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
                    placeholder="e.g. 2-8°C / Ambient"
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {HAZARD_CLASSES.map((hazard) => (
                      <option
                        key={hazard}
                        value={hazard}
                      >
                        {hazard.replace('_', ' ')}
                      </option>
                    ))}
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
                    disabled={
                      updateChemicalMutation.isPending
                    }
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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

            {/* ==================================================
                DESCRIPTION
                ================================================== */}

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
                rows={5}
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter additional information about this chemical..."
                disabled={
                  updateChemicalMutation.isPending
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />

            </div>

            {/* ==================================================
                ACTIONS
                ================================================== */}

            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-5">

              <Link
                href="/chemicals"
                className={`rounded-md border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 ${
                  updateChemicalMutation.isPending
                    ? 'pointer-events-none opacity-50'
                    : ''
                }`}
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={
                  updateChemicalMutation.isPending
                }
                className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {updateChemicalMutation.isPending
                  ? 'Updating Chemical...'
                  : 'Update Chemical'}
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}