"use client";

import { useState } from "react";
import { Form, Input, Button, App } from "antd";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";

interface LoginFormValues {
  correo: string;
  contrasena: string;
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<LoginFormValues>();
  const router = useRouter();
  const { message } = App.useApp();
  const { login } = useAuth();

  const handleSubmit = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.correo,
          password: values.contrasena,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        message.error(data?.message || "Credenciales inválidas. Intentá de nuevo.");
        return;
      }

      message.success("Inicio de sesión exitoso");
      if (data?.user) {
        await login(data.user);
      } else {
        await login();
      }
      // Force full reload to ensure cookie is available for next requests
      window.location.href = "/dashboard";
    } catch {
      message.error("Error de conexión. Intentá de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 80px",
          background: "#F8F9FA",
        }}
      >
        <div style={{ width: "100%", maxWidth: 520 }}>
          <div style={{ marginBottom: 44 }}>
            <h1
              style={{
                margin: 0,
                color: "#16163D",
                fontSize: 22,
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              Bienvenido
            </h1>
            <p style={{ margin: 0, color: "#4E4C4C", fontSize: 16 }}>
              Por favor ingresa tus credenciales
            </p>
          </div>

          <Form
            form={form}
            layout="vertical"
            autoComplete="off"
            onFinish={handleSubmit}
            style={{ marginBottom: 31 }}
          >
            <Form.Item
              label="Correo electrónico"
              name="correo"
              rules={[
                { required: true, message: "Ingresá tu correo" },
                { type: "email", message: "Correo inválido" },
              ]}
              style={{ marginBottom: 24 }}
            >
              <Input placeholder="Digita tu correo" size="large" />
            </Form.Item>

            <Form.Item
              label="Contraseña"
              name="contrasena"
              rules={[
                { required: true, message: "Ingresá tu contraseña" },
                { min: 8, message: "La contraseña debe tener al menos 8 caracteres" },
              ]}
              style={{ marginBottom: 24 }}
            >
              <Input.Password placeholder="Digita tu contraseña" size="large" />
            </Form.Item>

            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={loading}
              style={{
                width: "100%",
                height: 47,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Iniciar sesión
            </Button>
          </Form>

          <p
            style={{
              margin: 0,
              color: "#4E4C4C",
              fontSize: 16,
              fontWeight: 700,
              textAlign: "center",
              cursor: "pointer",
            }}
            onClick={() => router.push("/registry")}
          >
            ¿Necesitas una cuenta? Regístrate aquí
          </p>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          background: "#EDEDED",
        }}
      />
    </div>
  );
}
