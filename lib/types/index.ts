export type ItemCategory =
  | 'CHEMICAL'
  | 'EQUIPMENT'
  | 'REAGENT'
  | 'CONSUMABLE'
  | string;

export type Faculty =
  | 'HEALTH_SCIENCES'
  | 'ENGINEERING'
  | 'EDUCATION'
  | string;

export type StockStatus =
  | 'OK'
  | 'LOW'
  | 'OUT'
  | 'EXPIRING'
  | 'MAINTENANCE'
  | string;

export interface InventoryItem {
  id: string;
  itemId: string;
  name: string;
  category: string;
  faculty: string;
  casNumber?: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  storageTemperature?: string;
  expiryDate?: string;
  hazardClass?: string;
  status: string;
  lastCalibration?: string;
  custodian?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Equipment {
  id: string;
  itemId: string;
  name: string;
  category: string;
  faculty: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  lastCalibration?: string;
  custodian?: string;
  status: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateEquipmentRequest {
  itemId: string;
  name: string;
  faculty: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  lastCalibration?: string;
  custodian?: string;
  status?: string;
  description?: string;
}

export interface UpdateEquipmentRequest {
  itemId: string;
  name: string;
  faculty: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  lastCalibration?: string;
  custodian?: string;
  status?: string;
  description?: string;
}

export interface CalibrationRequest {
  date: string;
}

export interface Chemical {
  id: string;
  itemId: string;
  name: string;
  category: string;
  faculty: string;
  casNumber?: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  storageTemperature?: string;
  expiryDate?: string;
  hazardClass?: string;
  status?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateChemicalRequest {
  itemId: string;
  name: string;
  faculty: string;
  casNumber?: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  storageTemperature?: string;
  expiryDate?: string;
  hazardClass?: string;
  status?: string;
  description?: string;
}

export interface UpdateChemicalRequest {
  itemId: string;
  name: string;
  faculty: string;
  casNumber?: string;
  currentStock: number;
  unit: string;
  minStock: number;
  location: string;
  storageTemperature?: string;
  expiryDate?: string;
  hazardClass?: string;
  status?: string;
  description?: string;
}

export type RequestStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'CANCELLED'
  | string;

export interface InventoryRequest {
  id: string;
  requestId: string;
  itemId: string;
  itemName: string;
  requestorId: string;
  requestorName: string;
  requestorRole: string;
  faculty: string;
  quantity: number;
  projectName: string;
  purpose?: string;
  requestDate: string;
  duration?: string;
  status: RequestStatus;
  rejectionReason?: string;
}

export interface CreateInventoryRequest {
  itemId: string;
  quantity: number;
  projectName: string;
  purpose?: string;
  duration?: string;
}

export type POStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'DELIVERED'
  | 'CANCELLED'
  | string;

export interface ProcurementOrder {
  id: string;
  poNumber: string;
  vendorName: string;
  itemsDescription: string;
  totalAmount: number;
  status: POStatus;
  orderDate: string;
  expectedDeliveryDate?: string;
  actualDeliveryDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardStats {
  // Main dashboard statistics
  totalAssets: number;
  activeAlerts: number;
  openRequests: number;
  itemsExpiring: number;

  // Inventory health
  inStockItems: number;
  lowStockItems: number;
  outOfStockItems: number;
  expiringSoonItems: number;
  maintenanceItems: number;

  // Faculty breakdown
  healthSciencesItems: number;
  engineeringItems: number;
  educationItems: number;

  healthSciencesPercentage: number;
  engineeringPercentage: number;
  educationPercentage: number;

  // Category breakdown
  chemicalItems: number;
  reagentItems: number;
  equipmentItems: number;
  consumableItems: number;
  biologicalItems: number;

  // Alert breakdown
  dangerAlerts: number;
  warningAlerts: number;
  infoAlerts: number;
}

export type AlertType =
  | 'LOW_STOCK'
  | 'OUT_OF_STOCK'
  | 'EXPIRY'
  | 'MAINTENANCE'
  | 'HAZMAT_WARNING'
  | string;

export type AlertSeverity =
  | 'INFO'
  | 'WARNING'
  | 'DANGER'
  | string;

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  resolved: boolean;
  createdAt: string;
  resolvedAt?: string;
  item?: {
    id: string;
    itemId: string;
    name: string;
    category?: string;
    faculty?: string;
  };
}