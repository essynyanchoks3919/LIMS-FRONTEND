'use client';

import React, { useState } from 'react';
import { Chemical } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import ChemicalDetailModal from './chemical-detail-modal';

interface ChemicalsTableProps {
  chemicals: Chemical[];
}

export default function ChemicalsTable({ chemicals }: ChemicalsTableProps) {
  const [selectedChemical, setSelectedChemical] =    useState<Chemical | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getHazardColor = (hazard: string | undefined) => {
    if (!hazard || hazard === 'NONE') return 'bg-gray-100 text-gray-800';
    switch (hazard) {
      case 'CORROSIVE':
        return 'bg-orange-100 text-orange-800';
      case 'FLAMMABLE':
        return 'bg-yellow-100 text-yellow-800';
      case 'TOXIC_CARCINOGEN':
        return 'bg-red-100 text-red-800';
      case 'BSL_1':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStockColor = (current: number, min: number) => {
    if (current === 0) return 'bg-red-100 text-red-800';
    if (current < min) return 'bg-orange-100 text-orange-800';
    return 'bg-green-100 text-green-800';
  };

  const isExpiring = (expiryDate: string | undefined) => {
    if (!expiryDate) return false;
    const today = new Date();
    const expiry = new Date(expiryDate);
    const thirtyDaysFromNow = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    return expiry <= thirtyDaysFromNow;
  };

  const handleRowClick = (chemical: Chemical) => {
    setSelectedChemical(chemical);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 border-b border-gray-200">
              <TableHead className="font-semibold text-neutral-dark">ID</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Name</TableHead>
              <TableHead className="font-semibold text-neutral-dark">CAS No.</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Stock</TableHead>
              <TableHead className="font-semibold text-neutral-dark">
                Storage Temp
              </TableHead>
              <TableHead className="font-semibold text-neutral-dark">Expiry</TableHead>
              <TableHead className="font-semibold text-neutral-dark">Hazard</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {chemicals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  No chemicals found
                </TableCell>
              </TableRow>
            ) : (
              chemicals.map((chemical) => (
                <TableRow
                  key={chemical.id}
                  onClick={() => handleRowClick(chemical)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
                >
                  <TableCell className="font-mono text-sm text-gray-600 font-medium">
                    {chemical.itemId}
                  </TableCell>
                  <TableCell className="text-neutral-dark font-medium">
                    {chemical.name}
                  </TableCell>
                  <TableCell className="font-mono text-sm text-gray-600">
                    {chemical.casNumber || '—'}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStockColor(chemical.currentStock, chemical.minStock)}>
                      {chemical.currentStock} {chemical.unit}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {chemical.storageTemperature || '—'}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {chemical.expiryDate ? (
                      <span className={isExpiring(chemical.expiryDate) ? 'text-red-600 font-bold' : ''}>
                        {new Date(chemical.expiryDate).toLocaleDateString()}
                      </span>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                  <TableCell>
                    {chemical.hazardClass && (
                      <Badge className={getHazardColor(chemical.hazardClass)}>
                        {chemical.hazardClass}
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedChemical && (
        <ChemicalDetailModal
          chemical={selectedChemical}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedChemical(null);
          }}
        />
      )}
    </>
  );
}