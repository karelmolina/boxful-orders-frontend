"use client";

import { useState } from "react";
import Image from "next/image";
import { Layout, Menu, Button, Table, Input, Typography } from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  HistoryOutlined,
  DownloadOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";

const { Sider, Content, Header } = Layout;
const { Text } = Typography;

interface OrderRecord {
  key: string;
  orderNo: string;
  nombre: string;
  apellidos: string;
  departamento: string;
  municipio: string;
  paquetes: number;
}

const columns: ColumnsType<OrderRecord> = [
  {
    title: "No. de orden",
    dataIndex: "orderNo",
    key: "orderNo",
    render: (text) => (
      <Text strong style={{ color: "#4E4C4C", fontSize: 12 }}>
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
];

const sampleData: OrderRecord[] = [
  {
    key: "1",
    orderNo: "3446788",
    nombre: "Julio",
    apellidos: "Almendarez",
    departamento: "San Salvador",
    municipio: "San Salvador",
    paquetes: 4,
  },
];

export default function DashboardPage() {
  const [selectedMenu, setSelectedMenu] = useState("history");
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();

  const menuItems = [
    {
      key: "create",
      icon: <PlusOutlined />,
      label: "Crear orden",
    },
    {
      key: "history",
      icon: <HistoryOutlined />,
      label: "Historial",
    },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Silently proceed with logout even if request fails
    }
    logout();
    router.push("/login");
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider
        width={340}
        style={{
          background: "#F8F9FA",
          borderRight: "1px solid #EDEDED",
        }}
      >
        <div style={{ padding: "40px 32px" }}>
          {/* Logo area */}
          <div style={{ marginBottom: 32 }}>
            <Image
              src="/boxful.png"
              alt="BoxFul"
              width={140}
              height={40}
              style={{ objectFit: "contain" }}
              priority
            />
          </div>

          {/* Menu title */}
          <Text
            strong
            style={{
              display: "block",
              marginBottom: 16,
              color: "#161734",
              fontSize: 14,
            }}
          >
            MENÚ
          </Text>

          {/* Menu */}
          <Menu
            mode="vertical"
            selectedKeys={[selectedMenu]}
            onClick={({ key }) => setSelectedMenu(key)}
            items={menuItems}
            style={{
              background: "transparent",
              border: "none",
            }}
            theme="light"
          />
        </div>
      </Sider>

      {/* Main content */}
      <Layout style={{ background: "#F8F9FA" }}>
        {/* Header */}
        <Header
          style={{
            background: "rgba(255,255,255,0.70)",
            borderBottom: "1px solid #F2EEE6",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 100,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#050817",
            }}
          >
            Mis envíos
          </Text>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Text style={{ fontSize: 22, color: "#161734" }}>
              {isLoading ? "Cargando..." : (user?.name || user?.email || "Invitado")}
            </Text>
            <Button onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </Header>

        {/* Content */}
        <Content style={{ padding: "24px 32px" }}>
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
            >
              Descargar órdenes
            </Button>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            dataSource={sampleData}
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
        </Content>
      </Layout>
    </Layout>
  );
}
