"use client";

import { useState } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Row,
  Col,
  Modal,
  message,
  Space,
} from "antd";
import { LeftOutlined, ExclamationCircleFilled } from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import { useRouter } from "next/navigation";

interface RegistryFormValues {
  nombre: string;
  apellido: string;
  sexo: string;
  fechaNacimiento: Dayjs;
  correo: string;
  whatsapp: string;
  contrasena: string;
  repetirContrasena: string;
}

export default function RegistryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<RegistryFormValues>();
  const router = useRouter();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const phoneNumber = form.getFieldValue("whatsapp") || "";

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleOk = async () => {
    setLoading(true);
    try {
      const values = form.getFieldsValue();

      const registerRes = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.correo,
          password: values.contrasena,
        }),
      });

      const registerData = await registerRes.json().catch(() => null);

      if (!registerRes.ok) {
        message.error(registerData?.message || "Error al registrar. Intentá de nuevo.");
        setIsModalOpen(false);
        return;
      }

      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.correo,
          password: values.contrasena,
        }),
      });

      const loginData = await loginRes.json().catch(() => null);

      if (!loginRes.ok) {
        message.error(loginData?.message || "Registro OK pero error al iniciar sesión.");
        setIsModalOpen(false);
        return;
      }

      message.success("Registro exitoso");
      setIsModalOpen(false);
      router.push("/dashboard");
    } catch {
      message.error("Error de conexión. Intentá de nuevo.");
      setIsModalOpen(false);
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
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <LeftOutlined style={{ color: "#4E4C4C", fontSize: 14 }} />
              <h1
                style={{
                  margin: 0,
                  color: "#16163D",
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Cuéntanos de ti
              </h1>
            </div>
            <p style={{ margin: 0, color: "#4E4C4C", fontSize: 16 }}>
              Completa la información de registro
            </p>
          </div>

          <Form form={form} layout="vertical" autoComplete="off">
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Nombre"
                  name="nombre"
                  style={{ marginBottom: 24 }}
                >
                  <Input placeholder="Digita tu nombre" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Apellido"
                  name="apellido"
                  style={{ marginBottom: 24 }}
                >
                  <Input placeholder="Digita tu apellido" size="large" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Sexo"
                  name="sexo"
                  style={{ marginBottom: 24 }}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: "masculino", label: "Masculino" },
                      { value: "femenino", label: "Femenino" },
                      { value: "otro", label: "Otro" },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Fecha de nacimiento"
                  name="fechaNacimiento"
                  style={{ marginBottom: 24 }}
                >
                  <DatePicker
                    placeholder="Seleccionar"
                    size="large"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Correo electrónico"
                  name="correo"
                  style={{ marginBottom: 24 }}
                >
                  <Input placeholder="Digitar correo" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Número de whatsapp"
                  name="whatsapp"
                  style={{ marginBottom: 24 }}
                >
                  <Space.Compact block>
                    <Input
                      style={{ width: "30%" }}
                      defaultValue="+503"
                      disabled
                      size="large"
                    />
                    <Input
                      style={{ width: "70%" }}
                      placeholder="7777 7777"
                      size="large"
                    />
                  </Space.Compact>
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Contraseña"
                  name="contrasena"
                  style={{ marginBottom: 24 }}
                >
                  <Input.Password
                    placeholder="Digitar contraseña"
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Repetir contraseña"
                  name="repetirContrasena"
                  style={{ marginBottom: 24 }}
                >
                  <Input.Password
                    placeholder="Digitar contraseña"
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Button
              type="primary"
              size="large"
              onClick={showModal}
              loading={loading}
              style={{
                width: "100%",
                height: 47,
                fontSize: 16,
                fontWeight: 600,
                marginTop: 7,
              }}
            >
              Siguiente
            </Button>
          </Form>

          <p
            style={{
              margin: 0,
              marginTop: 24,
              color: "#4E4C4C",
              fontSize: 16,
              fontWeight: 700,
              textAlign: "center",
              cursor: "pointer",
            }}
            onClick={() => router.push("/login")}
          >
            ¿Ya tenés una cuenta? Iniciá sesión
          </p>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          background: "#EDEDED",
        }}
      />

      <Modal
        title="Confirmar número de teléfono"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        confirmLoading={loading}
        footer={[
          <Button key="cancel" onClick={handleCancel} size="large" disabled={loading}>
            Cancelar
          </Button>,
          <Button
            key="ok"
            type="primary"
            onClick={handleOk}
            size="large"
            loading={loading}
          >
            Aceptar
          </Button>,
        ]}
      >
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <ExclamationCircleFilled
            style={{ fontSize: 48, color: "#FFB745", marginBottom: 16 }}
          />
          <p
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 700,
              color: "#4E4C4C",
            }}
          >
            {phoneNumber
              ? `Está seguro de que desea continuar con el número +503 ${phoneNumber}?`
              : "Está seguro de que desea continuar?"}
          </p>
        </div>
      </Modal>
    </div>
  );
}
