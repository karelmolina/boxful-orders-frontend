"use client";

import { useState } from "react";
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
      <Text strong className="text-[#4E4C4C] text-xs">
        {text}
      </Text>
    ),
  },
  {
    title: "Nombre",
    dataIndex: "nombre",
    key: "nombre",
    render: (text) => (
      <Text className="text-[#4E4C4C] text-xs">{text}</Text>
    ),
  },
  {
    title: "Apellidos",
    dataIndex: "apellidos",
    key: "apellidos",
    render: (text) => (
      <Text className="text-[#4E4C4C] text-xs">{text}</Text>
    ),
  },
  {
    title: "Departamento",
    dataIndex: "departamento",
    key: "departamento",
    render: (text) => (
      <Text className="text-[#4E4C4C] text-xs">{text}</Text>
    ),
  },
  {
    title: "Municipio",
    dataIndex: "municipio",
    key: "municipio",
    render: (text) => (
      <Text className="text-[#4E4C4C] text-xs">{text}</Text>
    ),
  },
  {
    title: "Paquetes en orden",
    dataIndex: "paquetes",
    key: "paquetes",
    align: "center",
    render: (count) => (
      <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-[#EFFDF4] text-[#73BD28] text-xs font-medium">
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
    <Layout className="min-h-screen">
      {/* Sidebar */}
      <Sider
        width={340}
        className="bg-[#F8F9FA] border-r border-[#EDEDED]"
      >
        <div className="px-8 py-10">
          {/* Logo area */}
          <div className="mb-8 h-10" />

          {/* Menu title */}
          <Text
            strong
            className="block mb-4 text-[#161734] text-sm"
          >
            MENÚ
          </Text>

          {/* Menu */}
          <Menu
            mode="vertical"
            selectedKeys={[selectedMenu]}
            onClick={({ key }) => setSelectedMenu(key)}
            items={menuItems}
            className="bg-transparent border-none"
            theme="light"
          />
        </div>
      </Sider>

      {/* Main content */}
      <Layout className="bg-[#F8F9FA]">
        {/* Header */}
        <Header className="bg-white/70 border-b border-[#F2EEE6] px-6 flex items-center justify-between h-[100px]">
          <Text className="text-[22px] font-bold text-[#050817]">
            Mis envíos
          </Text>
          <div className="flex items-center gap-4">
            <Text className="text-[22px] text-[#161734]">
              {isLoading ? "Cargando..." : (user?.name || user?.email || "Invitado")}
            </Text>
            <Button onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </Header>

        {/* Content */}
        <Content className="px-8 py-6">
          {/* Filters */}
          <div className="mb-6 flex gap-3">
            <Input
              placeholder="Enero - Julio"
              prefix={<CalendarOutlined className="text-[#050817]" />}
              className="w-[181px] h-10 rounded-lg border-[#EDEDED] bg-white shadow-sm"
            />
            <Button
              type="primary"
              icon={<SearchOutlined />}
              size="large"
              className="bg-[#2E49CE] rounded-lg shadow-sm h-10"
            >
              Buscar
            </Button>
            <Button
              icon={<DownloadOutlined />}
              size="large"
              className="rounded-lg border-[#EDEDED] bg-white shadow-sm h-10 text-[#4E4C4C] font-semibold"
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
            className="bg-white rounded-xl shadow-sm"
          />
        </Content>
      </Layout>
    </Layout>
  );
}
