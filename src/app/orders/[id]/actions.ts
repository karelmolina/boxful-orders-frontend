"use server";

import { cookies } from "next/headers";
import { COOKIE_NAME } from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";

export async function cancelOrderAction(
  id: string
): Promise<{ success: true } | { success: false; message: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return { success: false, message: "No autorizado. Iniciá sesión primero." };
  }

  try {
    // Verify the order is still PENDING before cancelling
    const getRes = await fetch(`${BACKEND_URL}/api/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!getRes.ok) {
      const body = await getRes.json().catch(() => null);
      const message =
        body && typeof body === "object" && "message" in body && typeof body.message === "string"
          ? body.message
          : "No se pudo verificar el estado de la orden.";
      return { success: false, message };
    }

    const order = await getRes.json();
    if (order.status !== "PENDING") {
      return { success: false, message: "Solo se pueden cancelar órdenes pendientes." };
    }

    const patchRes = await fetch(`${BACKEND_URL}/api/orders/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: "CANCELLED" }),
    });

    if (!patchRes.ok) {
      const body = await patchRes.json().catch(() => null);
      const message =
        body && typeof body === "object" && "message" in body && typeof body.message === "string"
          ? body.message
          : "Error al cancelar la orden. Intentá de nuevo.";
      return { success: false, message };
    }

    return { success: true };
  } catch {
    return { success: false, message: "Error de conexión. Intentá de nuevo." };
  }
}
