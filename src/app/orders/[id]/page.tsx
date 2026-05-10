import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";
import { COOKIE_NAME } from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";
import type { OrderDetail } from "@/types/orders";
import { CancelButton } from "./CancelButton";
import { OrderDetailClient } from "./OrderDetailClient";

const statusLabel: Record<string, string> = {
  PENDING: "Pendiente",
  IN_TRANSIT: "En tránsito",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado",
};

const statusColor: Record<string, { bg: string; text: string }> = {
  PENDING: { bg: "#FFF8E1", text: "#F9A825" },
  IN_TRANSIT: { bg: "#E3F2FD", text: "#1976D2" },
  DELIVERED: { bg: "#EFFDF4", text: "#73BD28" },
  CANCELLED: { bg: "#FFF0F0", text: "#D32F2F" },
};

interface FetchResult {
  order?: OrderDetail;
  error?: string;
  status?: "unauthorized" | "notfound" | "error";
}

async function fetchOrder(id: string): Promise<FetchResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return { status: "unauthorized", error: "No autorizado" };
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (res.status === 404) {
      return { status: "notfound" };
    }

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      const message =
        data && typeof data === "object" && "message" in data && typeof data.message === "string"
          ? data.message
          : "Error al cargar la orden.";
      return { status: "error", error: message };
    }

    const order: OrderDetail = await res.json();
    return { order };
  } catch {
    return { status: "error", error: "Error de conexión. Intentá de nuevo." };
  }
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await fetchOrder(id);

  if (result.status === "unauthorized") {
    return (
      <div style={{ padding: 48, textAlign: "center" }}>
        <p>No autorizado. Iniciá sesión para ver esta orden.</p>
        <Link href="/login" style={{ color: "#2E49CE" }}>Ir al inicio de sesión</Link>
      </div>
    );
  }

  if (result.status === "notfound") {
    notFound();
  }

  if (result.status === "error") {
    return (
      <div style={{ padding: 48, textAlign: "center" }}>
        <p style={{ color: "#D32F2F" }}>{result.error}</p>
        <Link href="/dashboard" style={{ color: "#2E49CE" }}>Volver al dashboard</Link>
      </div>
    );
  }

  const order = result.order!;
  const colors = statusColor[order.status] || { bg: "#F5F5F5", text: "#616161" };

  return (
    <OrderDetailClient>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Title */}
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#161734",
              margin: "0 0 8px 0",
            }}
          >
            Detalle de orden
          </h1>
          <p style={{ fontSize: 14, color: "#6B7280", margin: 0 }}>
            Orden #{order.id.slice(-8).toUpperCase()}
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: "#FFF",
            borderRadius: 12,
            padding: "32px 40px",
            boxShadow: "0 1px 3px 0 rgba(0,0,0,0.08)",
          }}
        >
          {/* Status */}
          <div style={{ marginBottom: 24 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "6px 14px",
                borderRadius: 4,
                background: colors.bg,
                color: colors.text,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {statusLabel[order.status] || order.status}
            </span>
          </div>

          {/* Recipient info */}
          <Section title="Destinatario">
            <Row label="Nombre" value={order.recipient.name} />
            <Row label="Teléfono" value={order.recipient.phone} />
            <Row label="Dirección" value={order.recipient.address} />
            <Row label="Departamento" value={order.recipient.state} />
            <Row label="Municipio" value={order.recipient.city} />
            <Row label="Código postal" value={order.recipient.zipCode} />
          </Section>

          {/* Shipping info */}
          <Section title="Envío">
            <Row
              label="Tipo de envío"
              value={order.shippingType === "EXPRESS" ? "Express" : "Estándar"}
            />
            <Row label="Fecha de entrega" value={new Date(order.deliveryDate).toLocaleDateString("es-SV")} />
          </Section>

          {/* Products */}
          <Section title={`Productos (${order.products.length})`}>
            {order.products.map((product, idx) => (
              <div
                key={idx}
                style={{
                  background: "#F8F9FA",
                  borderRadius: 8,
                  padding: "12px 16px",
                  marginBottom: 8,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: "#161734", marginBottom: 4 }}>
                  Producto {idx + 1}
                </div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>
                  {product.length}×{product.height}×{product.width} cm · {product.weight} lbs · {product.content}
                </div>
              </div>
            ))}
          </Section>

          {/* COD */}
          {order.isCOD && (
            <Section title="Pago contra entrega">
              <Row label="Monto" value={`$${order.codAmount ?? 0}`} />
            </Section>
          )}

          {/* Cancel button */}
          <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid #EDEDED" }}>
            <CancelButton id={id} initialStatus={order.status} />
          </div>
        </div>
      </div>
    </OrderDetailClient>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2
        style={{
          fontSize: 14,
          fontWeight: 700,
          color: "#161734",
          margin: "0 0 12px 0",
        }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "6px 0",
        borderBottom: "1px solid #F2EEE6",
      }}
    >
      <span style={{ fontSize: 13, color: "#6B7280" }}>{label}</span>
      <span style={{ fontSize: 13, color: "#161734", fontWeight: 500 }}>{value}</span>
    </div>
  );
}
