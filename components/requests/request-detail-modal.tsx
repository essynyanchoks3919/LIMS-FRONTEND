'use client';

import React, { useState } from 'react';
import { InventoryRequest } from '@/lib/types';
import { useRequests } from '@/lib/hooks/useRequests';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Input } from '@/components/ui/input';

interface RequestDetailModalProps {
  request: InventoryRequest;
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestDetailModal({
  request,
  isOpen,
  onClose,
}: RequestDetailModalProps) {
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const { approveRequestMutation, rejectRequestMutation } = useRequests();

  const handleApprove = () => {
    approveRequestMutation.mutate(request.id, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  const handleReject = () => {
    if (rejectionReason.trim()) {
      rejectRequestMutation.mutate(
        { id: request.id, reason: rejectionReason },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-blue-100 text-blue-800';
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {request.itemName}
          </DialogTitle>
          <DialogDescription>
            <Badge className={`mt-2 ${getStatusColor(request.status)}`}>
              {request.status}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Request ID</p>
            <p className="text-sm text-neutral-dark font-medium">{request.requestId}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Item ID</p>
            <p className="text-sm font-mono text-neutral-dark">{request.itemId}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Requestor</p>
            <p className="text-sm text-neutral-dark">{request.requestorName}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Role</p>
            <Badge className="mt-1 bg-blue-100 text-blue-800">
              {request.requestorRole}
            </Badge>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Faculty</p>
            <p className="text-sm text-neutral-dark">{request.faculty}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Quantity</p>
            <p className="text-sm font-mono text-neutral-dark">{request.quantity}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Request Date</p>
            <p className="text-sm text-neutral-dark">
              {new Date(request.requestDate).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase">Duration</p>
            <p className="text-sm text-neutral-dark">{request.duration}</p>
          </div>
        </div>

        {request.purpose && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 uppercase mb-1">Purpose</p>
            <p className="text-sm text-neutral-dark bg-gray-50 p-3 rounded-lg">
              {request.purpose}
            </p>
          </div>
        )}

        {request.rejectionReason && request.status === 'REJECTED' && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-xs font-medium text-red-700 uppercase mb-1">
              Rejection Reason
            </p>
            <p className="text-sm text-red-700">{request.rejectionReason}</p>
          </div>
        )}

        {request.status === 'PENDING' && !showRejectForm && (
          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button onClick={onClose} variant="outline">
              Close
            </Button>
            <Button
              onClick={() => setShowRejectForm(true)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Reject Request
            </Button>
            <Button
              onClick={handleApprove}
              className="btn-primary"
              disabled={approveRequestMutation.isPending}
            >
              {approveRequestMutation.isPending ? (
                <LoadingSpinner className="h-4 w-4 mr-2" />
              ) : null}
              Approve
            </Button>
          </div>
        )}

        {showRejectForm && request.status === 'PENDING' && (
          <div className="border-t pt-4">
            <p className="text-sm font-medium text-neutral-dark mb-3">
              Reason for rejection:
            </p>
            <Input
              placeholder="Enter reason for rejection..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="mb-4"
            />
            <div className="flex gap-3 justify-end">
              <Button
                onClick={() => setShowRejectForm(false)}
                variant="outline"
              >
                Cancel
              </Button>
              <Button
                onClick={handleReject}
                className="bg-red-600 hover:bg-red-700 text-white"
                disabled={!rejectionReason.trim() || rejectRequestMutation.isPending}
              >
                {rejectRequestMutation.isPending ? (
                  <LoadingSpinner className="h-4 w-4 mr-2" />
                ) : null}
                Confirm Rejection
              </Button>
            </div>
          </div>
        )}

        {request.status !== 'PENDING' && (
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button onClick={onClose}>Close</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}