'use client';

import React from 'react';
import Link from 'next/link';

import RequestForm from '@/components/requests/request-form';

export default function CreateRequestPage() {
  return (
    <div className="min-h-screen bg-neutral-lighter p-6">
      <div className="mx-auto max-w-3xl">

        {/* Header */}

        <div className="mb-8">
          <Link
            href="/requests"
            className="mb-4 inline-flex text-sm font-medium text-primary hover:underline"
          >
            ← Back to Requests
          </Link>

          <h1 className="text-4xl font-bold text-neutral-dark">
            New Item Request
          </h1>

          <p className="mt-2 text-gray-600">
            Submit a request for laboratory inventory items.
            Your request will be reviewed before approval.
          </p>
        </div>

        {/* Form Card */}

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <RequestForm />
        </div>

      </div>
    </div>
  );
}