"use server";

import { cookies } from "next/headers";
import { orderSchema } from "@/lib/validation";
import { verifyToken, COOKIE_NAME } from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";
import type { CreateOrderInput } from "@/types/orders";

function toPayload(data: CreateOrderInput) {
  const expectedAmountNum =
    data.hasCod && data.expectedAmount != null
      ? Number(data.expectedAmount)
      : undefined;

  return {
    pickupAddress: data.pickupAddress,
    recipient: {
      name: `${data.firstName} ${data.lastName}`.trim(),
      phone: `${data.countryCode}${data.phone}`,
      email: data.email,
      address: data.deliveryAddress,
      city: data.municipality,
      state: data.department,
      zipCode: data.zipCode,
    },
    products: data.products,
    isCOD: data.hasCod,
    deliveryDate: data.scheduledDate,
    shippingType: "STANDARD",
    expectedAmount:
      expectedAmountNum && !Number.isNaN(expectedAmountNum)
        ? expectedAmountNum
        : undefined,
  };
}

export async function createOrderAction(
  data: CreateOrderInput
): Promise<{ success: true } | { success: false; message: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return { success: false, message: "No autorizado. Iniciá sesión primero." };
  }

  const claims = await verifyToken(token);
  if (!claims) {
    return { success: false, message: "Sesión inválida. Iniciá sesión de nuevo." };
  }

  const payload = toPayload(data);
  const parseResult = orderSchema.safeParse(payload);

  if (!parseResult.success) {
    const firstError = Object.values(parseResult.error.flatten().fieldErrors).flat()[0];
    return {
      success: false,
      message: firstError || "Datos inválidos. Revisá los campos.",
    };
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(parseResult.data),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      const message =
        body && typeof body === "object" && "message" in body && typeof body.message === "string"
          ? body.message
          : "Error al crear la orden. Intentá de nuevo.";
      return { success: false, message };
    }

    return { success: true };
  } catch {
    return { success: false, message: "Error de conexión. Intentá de nuevo." };
  }
}
