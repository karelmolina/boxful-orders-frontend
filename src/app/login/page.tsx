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
      login();
      router.push("/dashboard");
    } catch {
      message.error("Error de conexión. Intentá de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex-1 flex justify-center items-center px-20 py-10 bg-[#F8F9FA]">
        <div className="w-full max-w-[520px]">
          <div className="mb-11">
            <h1 className="m-0 text-[#16163D] text-[22px] font-bold mb-3">
              Bienvenido
            </h1>
            <p className="m-0 text-[#4E4C4C] text-base">
              Por favor ingresa tus credenciales
            </p>
          </div>

          <Form
            form={form}
            layout="vertical"
            autoComplete="off"
            onFinish={handleSubmit}
            className="mb-8"
          >
            <Form.Item
              label="Correo electrónico"
              name="correo"
              rules={[
                { required: true, message: "Ingresá tu correo" },
                { type: "email", message: "Correo inválido" },
              ]}
              className="mb-6"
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
              className="mb-6"
            >
              <Input.Password placeholder="Digita tu contraseña" size="large" />
            </Form.Item>

            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={loading}
              className="w-full h-[47px] text-base font-semibold"
            >
              Iniciar sesión
            </Button>
          </Form>

          <p
            className="m-0 text-[#4E4C4C] text-base font-bold text-center cursor-pointer"
            onClick={() => router.push("/registry")}
          >
            ¿Necesitas una cuenta? Regístrate aquí
          </p>
        </div>
      </div>

      <div className="flex-1 bg-[#EDEDED]" />
    </div>
  );
}
