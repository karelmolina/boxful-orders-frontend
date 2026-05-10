"use client";

import { useState, useEffect, useCallback } from "react";
import { Button, Table, Input, Typography, Spin, App } from "antd";
import {
  SearchOutlined,
  DownloadOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useRouter } from "next/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import type { OrderListItem } from "@/types/orders";

const { Text } = Typography;

interface TableRow {
  key: string;
  orderNo: string;
  nombre: string;
  apellidos: string;
  departamento: string;
  municipio: string;
  paquetes: number;
  estado: string;
}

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

function formatStatus(status: string) {
  const label = statusLabel[status] || status;
  const colors = statusColor[status] || { bg: "#F5F5F5", text: "#616161" };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4px 10px",
        borderRadius: 4,
        background: colors.bg,
        color: colors.text,
        fontSize: 12,
        fontWeight: 500,
      }}
    >
      {label}
    </span>
  );
}

function getColumns(router: ReturnType<typeof useRouter>): ColumnsType<TableRow> {
  return [
    {
      title: "No. de orden",
      dataIndex: "orderNo",
      key: "orderNo",
      render: (text, record) => (
        <Text
          strong
          style={{ color: "#4E4C4C", fontSize: 12, cursor: "pointer" }}
          onClick={() => {
            router.push(`/orders/${record.key}`);
          }}
        >
          {text}
        </Text>
      ),
    },
    {
      title: "Nombre",
      dataIndex: "nombre",
      key: "nombre",
      render: (text) => (
        <Text style={{ color: "#4E4C4C", fontSize: 12 }}>{text}</Text>
      ),
    },
    {
      title: "Apellidos",
      dataIndex: "apellidos",
      key: "apellidos",
      render: (text) => (
        <Text style={{ color: "#4E4C4C", fontSize: 12 }}>{text}</Text>
      ),
    },
    {
      title: "Departamento",
      dataIndex: "departamento",
      key: "departamento",
      render: (text) => (
        <Text style={{ color: "#4E4C4C", fontSize: 12 }}>{text}</Text>
      ),
    },
    {
      title: "Municipio",
      dataIndex: "municipio",
      key: "municipio",
      render: (text) => (
        <Text style={{ color: "#4E4C4C", fontSize: 12 }}>{text}</Text>
      ),
    },
    {
      title: "Paquetes en orden",
      dataIndex: "paquetes",
      key: "paquetes",
      align: "center",
      render: (count) => (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "4px 8px",
            borderRadius: 4,
            background: "#EFFDF4",
            color: "#73BD28",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          {count}
        </span>
      ),
    },
    {
      title: "Estado",
      dataIndex: "estado",
      key: "estado",
      render: (status) => formatStatus(status),
    },
  ];
}

function mapOrdersToRows(orders: OrderListItem[]): TableRow[] {
  return orders.map((order) => {
    const nameParts = order.recipient.name.split(" ");
    const nombre = nameParts[0] || "";
    const apellidos = nameParts.slice(1).join(" ") || "";
    return {
      key: order.id,
      orderNo: order.id.slice(-8).toUpperCase(),
      nombre,
      apellidos,
      departamento: order.recipient.state,
      municipio: order.recipient.city,
      paquetes: order.products.length,
      estado: order.status,
    };
  });
}

export default function DashboardPage() {
  const [orders, setOrders] = useState<OrderListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { message } = App.useApp();

  useEffect(() => {
    let cancelled = false;

    fetch("/api/orders", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        if (!res.ok) {
          throw new Error("Error al cargar las órdenes.");
        }
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (data) {
          const list = Array.isArray(data) ? data : data.orders || [];
          setOrders(list);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Error desconocido.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [router]);

  const tableData = mapOrdersToRows(orders);

  const handleDownload = useCallback(async () => {
    try {
      const res = await fetch("/api/orders/download/csv", {
        credentials: "include",
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.message || "Error al descargar las órdenes."
        );
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "ordenes.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      message.success("Descarga completada");
    } catch (err) {
      message.error(
        err instanceof Error ? err.message : "Error al descargar las órdenes."
      );
    }
  }, [router, message]);

  return (
    <AppLayout title="Mis envíos">
      {/* Filters */}
      <div style={{ marginBottom: 24, display: "flex", gap: 12 }}>
        <Input
          placeholder="Enero - Julio"
          prefix={<CalendarOutlined style={{ color: "#050817" }} />}
          style={{
            width: 181,
            height: 40,
            borderRadius: 8,
            borderColor: "#EDEDED",
            background: "#FFF",
            boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)",
          }}
        />
        <Button
          type="primary"
          icon={<SearchOutlined />}
          size="large"
          style={{
            background: "#2E49CE",
            borderRadius: 8,
            boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)",
            height: 40,
          }}
        >
          Buscar
        </Button>
        <Button
          icon={<DownloadOutlined />}
          size="large"
          style={{
            borderRadius: 8,
            borderColor: "#EDEDED",
            background: "#FFF",
            boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)",
            height: 40,
            color: "#4E4C4C",
            fontWeight: 600,
          }}
          onClick={handleDownload}
        >
          Descargar órdenes
        </Button>
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ textAlign: "center", padding: 48 }}>
          <Spin size="large" />
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: 48 }}>
          <Text style={{ color: "#D32F2F", fontSize: 14 }}>{error}</Text>
        </div>
      ) : tableData.length === 0 ? (
        <div style={{ textAlign: "center", padding: 48, background: "#FFF", borderRadius: 12 }}>
          <Text style={{ color: "#6B7280", fontSize: 14 }}>
            No tenés órdenes aún. Creá tu primera orden haciendo clic en &quot;Crear orden&quot;.
          </Text>
        </div>
      ) : (
        <Table
          columns={getColumns(router)}
          dataSource={tableData}
          pagination={false}
          rowSelection={{
            type: "checkbox",
          }}
          style={{
            background: "#FFF",
            borderRadius: 12,
            boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)",
          }}
        />
      )}
    </AppLayout>
  );
}
