'use client';

import React, { useState } from 'react';
import { InventoryItem } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import InventoryDetailModal from './inventory-detail-modal';

interface InventoryTableProps {
  items: InventoryItem[];
}

export default function InventoryTable({ items }: InventoryTableProps) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK':
        return 'bg-green-100 text-green-800';
      case 'LOW':
        return 'bg-yellow-100 text-yellow-800';
      case 'OUT':
        return 'bg-red-100 text-red-800';
      case 'EXPIRING':
        return 'bg-orange-100 text-orange-800';
      case 'MAINTENANCE':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRowClick = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="card-base overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 border-b border-gray-200">
              <TableHead className="font-semibold text-neutral-dark">ID</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Name</TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Category
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Faculty
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Stock
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Location
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  No items found
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow
                  key={item.id}
                  onClick={() => handleRowClick(item)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <TableCell className="font-mono text-sm text-gray-600">
                    {item.itemId}
                  </TableCell>
                  <TableCell className="font-medium text-neutral-dark">
                    {item.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.category}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {item.faculty}
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {item.currentStock} {item.unit}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {item.location}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedItem && (
        <InventoryDetailModal
          item={selectedItem}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
        />
      )}
    </>
  );
}