// Core WMS Types

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  quantity: number;
  unit: string;
  location: WarehouseLocation;
  minStock: number;
  maxStock: number;
  cost: number;
  price: number;
  weight: number;
  dimensions: Dimensions;
  barcode: string;
  status: "active" | "inactive" | "discontinued";
  createdAt: Date;
  updatedAt: Date;
}

export interface WarehouseLocation {
  zone: string;
  aisle: string;
  rack: string;
  shelf: string;
  bin: string;
}

export interface Dimensions {
  length: number;
  width: number;
  height: number;
  unit: "in" | "cm";
}

export interface Order {
  id: string;
  orderNumber: string;
  type: "inbound" | "outbound" | "transfer";
  status: "pending" | "processing" | "picked" | "packed" | "shipped" | "delivered" | "cancelled";
  customer: string;
  items: OrderItem[];
  priority: "low" | "normal" | "high" | "urgent";
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
}

export interface OrderItem {
  itemId: string;
  sku: string;
  name: string;
  quantity: number;
  pickedQuantity: number;
}

export interface Shipment {
  id: string;
  orderId: string;
  carrier: string;
  trackingNumber: string;
  status: "pending" | "in_transit" | "delivered" | "returned";
  estimatedDelivery: Date;
  actualDelivery?: Date;
  weight: number;
  cost: number;
}

export interface Receipt {
  id: string;
  purchaseOrderNumber: string;
  supplier: string;
  status: "expected" | "arrived" | "inspecting" | "put_away" | "completed";
  items: ReceiptItem[];
  receivedAt?: Date;
  completedAt?: Date;
}

export interface ReceiptItem {
  itemId: string;
  sku: string;
  name: string;
  expectedQuantity: number;
  receivedQuantity: number;
  damagedQuantity: number;
  location: WarehouseLocation;
}
