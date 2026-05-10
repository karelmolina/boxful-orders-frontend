import type { Dayjs } from "dayjs";

export interface Municipality {
  code: string;
  name: string;
}

export interface Department {
  code: string;
  name: string;
  municipalities: Municipality[];
}

export interface ProductItem {
  length: number; // cm
  height: number; // cm
  width: number; // cm
  weight: number; // lbs
  content: string;
}

export interface Recipient {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface OrderFormData {
  // Step 1 — Shipping
  pickupAddress: string;
  scheduledDate: Dayjs;
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string; // 8 digits, no prefix
  deliveryAddress: string;
  department: string;
  municipality: string;
  referencePoint?: string;
  instructions?: string;
  // Step 2 — Products
  hasCod: boolean;
  codAmount?: number;
  products: ProductItem[];
}

// Serializable input for the server action (Dayjs -> string)
export interface CreateOrderInput {
  pickupAddress: string;
  scheduledDate: string; // ISO 8601
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  deliveryAddress: string;
  department: string;
  municipality: string;
  zipCode: string;
  hasCod: boolean;
  expectedAmount?: number;
  products: ProductItem[];
}

export interface CreateOrderPayload {
  recipient: Recipient;
  products: ProductItem[];
  isCOD: boolean;
  deliveryDate: string; // ISO 8601
  shippingType: "STANDARD" | "EXPRESS";
  expectedAmount?: number;
}

export interface OrderListItem {
  id: string;
  status: string;
  recipient: Recipient;
  products: ProductItem[];
  isCOD: boolean;
  deliveryDate: string;
  shippingType: "STANDARD" | "EXPRESS";
  createdAt: string;
}

export interface OrderDetail extends OrderListItem {
  codAmount?: number;
  updatedAt?: string;
}

export interface SettlementTotalResponse {
  totalOrders: number;
  totalSettlement: number;
  totalCollected: number;
  totalShippingCosts: number;
  totalCommissionCOD: number;
  codOrdersCount: number;
  nonCodOrdersCount: number;
}
