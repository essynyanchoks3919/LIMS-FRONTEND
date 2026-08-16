'use client';

import React, { useState } from 'react';
import { ProcurementOrder } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import ProcurementDetailModal from './procurement-detail-modal';

interface ProcurementTableProps {
  orders: ProcurementOrder[];
}

export default function ProcurementTable({ orders }: ProcurementTableProps) {
  const [selectedOrder, setSelectedOrder] = useState<ProcurementOrder | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleRowClick = (order: ProcurementOrder) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 border-b border-gray-200">
              <TableHead className="font-semibold text-neutral-dark">PO Number</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Vendor</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Items</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Amount</TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Order Date
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  No procurement orders found
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow
                  key={order.id}
                  onClick={() => handleRowClick(order)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
                >
                  <TableCell className="font-mono text-sm text-gray-600 font-medium">
                    {order.poNumber}
                  </TableCell>
                  <TableCell className="text-neutral-dark font-medium">
                    {order.vendorName}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600 truncate">
                    {order.itemsDescription}
                  </TableCell>
                  <TableCell className="font-mono text-sm font-medium text-secondary">
                    KES {order.totalAmount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedOrder && (
        <ProcurementDetailModal
          order={selectedOrder}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedOrder(null);
          }}
        />
      )}
    </>
  );
}