'use client';

import React, { useState } from 'react';
import { InventoryRequest } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import RequestDetailModal from './request-detail-modal';

interface RequestsTableProps {
  requests: InventoryRequest[];
}

export default function RequestsTable({ requests }: RequestsTableProps) {
  const [selectedRequest, setSelectedRequest] = useState<InventoryRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-blue-100 text-blue-800';
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'CANCELLED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRowClick = (request: InventoryRequest) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 border-b border-gray-200">
              <TableHead className="font-semibold text-neutral-dark">
                Request ID
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">Item</TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Requestor
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Faculty
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">Qty</TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Request Date
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  No requests found
                </TableCell>
              </TableRow>
            ) : (
              requests.map((request) => (
                <TableRow
                  key={request.id}
                  onClick={() => handleRowClick(request)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
                >
                  <TableCell className="font-mono text-sm text-gray-600 font-medium">
                    {request.requestId}
                  </TableCell>
                  <TableCell className="text-neutral-dark font-medium">
                    {request.itemName}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {request.requestorName}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {request.faculty}
                  </TableCell>
                  <TableCell className="font-mono text-sm font-medium">
                    {request.quantity}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {new Date(request.requestDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedRequest && (
        <RequestDetailModal
          request={selectedRequest}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedRequest(null);
          }}
        />
      )}
    </>
  );
}