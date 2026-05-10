"use client";

import { Form, Input, DatePicker, Row, Col } from "antd";
import { EnvironmentOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ShippingStep() {
  return (
    <div>
      {/* Pickup & Schedule */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <EnvironmentOutlined style={{ color: "#2E49CE", fontSize: 16 }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#161734" }}>
            Datos de recolección
          </span>
        </div>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="pickupAddress"
              label="Dirección de pickup"
              rules={[
                { required: true, message: "Dirección de pickup requerida" },
                { min: 10, message: "Mínimo 10 caracteres" },
              ]}
              style={{ marginBottom: 16 }}
            >
              <Input.TextArea
                placeholder="Dirección completa de recolección"
                rows={2}
                showCount
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="scheduledDate"
              label="Fecha programada"
              rules={[
                { required: true, message: "Fecha requerida" },
                {
                  validator: (_, value) =>
                    value && !value.isBefore(dayjs().startOf("day"))
                      ? Promise.resolve()
                      : Promise.reject("Debe ser hoy o una fecha futura"),
                },
              ]}
              style={{ marginBottom: 16 }}
            >
              <DatePicker
                style={{ width: "100%" }}
                format="DD/MM/YYYY"
                disabledDate={(current) => current && current < dayjs().startOf("day")}
                placeholder="Selecciona fecha"
              />
            </Form.Item>
          </Col>
        </Row>
      </div>

      {/* Recipient */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <UserOutlined style={{ color: "#2E49CE", fontSize: 16 }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#161734" }}>
            Datos del destinatario
          </span>
        </div>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="firstName"
              label="Nombre"
              rules={[
                { required: true, message: "Nombre requerido" },
                { min: 2, message: "Mínimo 2 caracteres" },
                {
                  pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                  message: "Solo letras",
                },
              ]}
              style={{ marginBottom: 16 }}
            >
              <Input placeholder="Nombre del destinatario" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="lastName"
              label="Apellido"
              rules={[
                { required: true, message: "Apellido requerido" },
                { min: 2, message: "Mínimo 2 caracteres" },
                {
                  pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                  message: "Solo letras",
                },
              ]}
              style={{ marginBottom: 16 }}
            >
              <Input placeholder="Apellido del destinatario" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Correo electrónico"
              rules={[
                { required: true, message: "Correo requerido" },
                {
                  pattern: EMAIL_REGEX,
                  message: "Formato de correo inválido",
                },
              ]}
              style={{ marginBottom: 16 }}
            >
              <Input prefix={<MailOutlined />} placeholder="correo@ejemplo.com" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Teléfono"
              rules={[
                { required: true, message: "Teléfono requerido" },
                {
                  pattern: /^\+503\s?\d{8}$/,
                  message: "Formato: +503 followed by 8 digits",
                },
              ]}
              style={{ marginBottom: 16 }}
            >
              <Input addonBefore="+503" placeholder="00000000" />
            </Form.Item>
          </Col>
        </Row>
      </div>

      {/* Delivery Address */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <EnvironmentOutlined style={{ color: "#2E49CE", fontSize: 16 }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#161734" }}>
            Dirección de entrega
          </span>
        </div>

        <Form.Item
          name="deliveryAddress"
          label="Dirección de entrega"
          rules={[
            { required: true, message: "Dirección requerida" },
            { min: 10, message: "Mínimo 10 caracteres" },
          ]}
          style={{ marginBottom: 16 }}
        >
          <Input.TextArea placeholder="Dirección completa de entrega" rows={2} showCount />
        </Form.Item>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="department"
              label="Departamento"
              rules={[{ required: true, message: "Departamento requerido" }]}
              style={{ marginBottom: 16 }}
            >
              <Input placeholder="Ej: San Salvador" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="municipality"
              label="Municipio"
              rules={[{ required: true, message: "Municipio requerido" }]}
              style={{ marginBottom: 16 }}
            >
              <Input placeholder="Ej: San Salvador" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="referencePoint"
              label="Punto de referencia"
              rules={[{ max: 100, message: "Máximo 100 caracteres" }]}
              style={{ marginBottom: 16 }}
            >
              <Input placeholder="Ej: Frente al parque" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="instructions"
          label="Instrucciones"
          rules={[{ max: 500, message: "Máximo 500 caracteres" }]}
          style={{ marginBottom: 0 }}
        >
          <Input.TextArea placeholder="Instrucciones especiales para la entrega" rows={2} showCount />
        </Form.Item>
      </div>
    </div>
  );
}