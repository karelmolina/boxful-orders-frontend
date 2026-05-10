"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Layout, Button, Typography } from "antd";
import { PlusOutlined, HistoryOutlined } from "@ant-design/icons";
import { useAuth } from "@/context/auth";
import { SettlementBadge } from "./SettlementBadge";

const { Sider, Header, Content } = Layout;
const { Text } = Typography;

interface MenuItemProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

function MenuItem({ href, icon, label, isActive }: MenuItemProps) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        height: 48,
        padding: "0 16px",
        borderRadius: 8,
        background: isActive ? "#2E49CE" : "transparent",
        color: isActive ? "#FFF" : "#161734",
        textDecoration: "none",
        fontSize: 14,
        fontWeight: 500,
        transition: "background 0.2s, color 0.2s",
      }}
    >
      {icon}
      {label}
    </Link>
  );
}

interface AppLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function AppLayout({ title, children }: AppLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();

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

          {/* Menu items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <MenuItem
              href="/orders/create"
              icon={<PlusOutlined />}
              label="Crear orden"
              isActive={pathname === "/orders/create"}
            />
            <MenuItem
              href="/dashboard"
              icon={<HistoryOutlined />}
              label="Historial"
              isActive={pathname === "/dashboard"}
            />
          </div>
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
            {title}
          </Text>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <SettlementBadge />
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
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
