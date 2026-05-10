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

export interface OrderFormData {
  // Step 1 — Shipping
  pickupAddress: string;
  scheduledDate: Dayjs;
  firstName: string;
  lastName: string;
  email: string;
  phone: string; // includes +503 prefix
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

export interface CreateOrderPayload {
  pickupAddress: string;
  scheduledDate: string; // ISO 8601
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  department: string;
  municipality: string;
  referencePoint?: string;
  instructions?: string;
  products: ProductItem[];
  cod?: { amount: number };
}