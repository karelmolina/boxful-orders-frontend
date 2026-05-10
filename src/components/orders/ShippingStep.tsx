"use client";

import { Form, Input, DatePicker, Row, Col, Select, Switch, Space } from "antd";
import { MailOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ShippingStep() {
  return (
    <div>
      {/* Section title */}
      <div style={{ marginBottom: 24 }}>
        <span
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#161734",
          }}
        >
          Completa los datos
        </span>
      </div>

      {/* Pickup address & Scheduled date */}
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="pickupAddress"
            label="Dirección de recolección"
            rules={[
              { required: true, message: "Dirección de recolección requerida" },
              { min: 10, message: "Mínimo 10 caracteres" },
            ]}
          >
            <Input
              placeholder="Colonia Los Magnolios, calle militar 1, San Salvador"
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
          >
            <DatePicker
              style={{ width: "100%" }}
              format="DD/MM/YYYY"
              disabledDate={(current) =>
                current ? current < dayjs().startOf("day") : false
              }
              placeholder="DD/MM/AAAA"
              suffixIcon={<span>📅</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      {/* First name & Last name */}
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="firstName"
            label="Nombres"
            rules={[
              { required: true, message: "Nombre requerido" },
              { min: 2, message: "Mínimo 2 caracteres" },
              {
                pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                message: "Solo letras",
              },
            ]}
          >
            <Input placeholder="Gabriela" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="lastName"
            label="Apellidos"
            rules={[
              { required: true, message: "Apellido requerido" },
              { min: 2, message: "Mínimo 2 caracteres" },
              {
                pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                message: "Solo letras",
              },
            ]}
          >
            <Input placeholder="Díaz López" />
          </Form.Item>
        </Col>
      </Row>

      {/* Email & Phone */}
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
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="gabydiaz@gmail.com"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="phone"
            label="Teléfono"
            rules={[
              { required: true, message: "Teléfono requerido" },
              {
                pattern: /^\d{8}$/,
                message: "Debe tener 8 dígitos",
              },
            ]}
          >
            <Space.Compact style={{ width: "100%" }}>
              <Form.Item
                name="countryCode"
                initialValue="+503"
                noStyle
              >
                <Select style={{ width: 90 }}>
                  <Select.Option value="+503">+503</Select.Option>
                  <Select.Option value="+505">+505</Select.Option>
                  <Select.Option value="+502">+502</Select.Option>
                  <Select.Option value="+506">+506</Select.Option>
                  <Select.Option value="+507">+507</Select.Option>
                  <Select.Option value="+1">+1</Select.Option>
                </Select>
              </Form.Item>
              <Input style={{ width: "calc(100% - 90px)" }} placeholder="7777 7777" />
            </Space.Compact>
          </Form.Item>
        </Col>
      </Row>

      {/* Delivery address */}
      <Form.Item
        name="deliveryAddress"
        label="Dirección del destinatario"
        rules={[
          { required: true, message: "Dirección requerida" },
          { min: 10, message: "Mínimo 10 caracteres" },
        ]}
      >
        <Input
          placeholder="Final 49 Av. Sur y Bulevar Los Próceres, Smartcenter Bodega #5, San Salvador"
        />
      </Form.Item>

      {/* Department, Municipality, Reference point */}
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name="department"
            label="Departamento"
            rules={[{ required: true, message: "Departamento requerido" }]}
          >
            <Input placeholder="San Salvador" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="municipality"
            label="Municipio"
            rules={[{ required: true, message: "Municipio requerido" }]}
          >
            <Input placeholder="San Salvador" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="referencePoint"
            label="Punto de referencia"
            rules={[{ max: 100, message: "Máximo 100 caracteres" }]}
          >
            <Input placeholder="Cerca de redondel Árbol de la Paz" />
          </Form.Item>
        </Col>
      </Row>

      {/* Instructions */}
      <Form.Item
        name="instructions"
        label="Instrucciones"
        rules={[{ max: 500, message: "Máximo 500 caracteres" }]}
      >
        <Input.TextArea
          placeholder="Llamar antes de entregar"
          rows={2}
          showCount
          maxLength={500}
        />
      </Form.Item>

      {/* COD Section */}
      <Form.Item noStyle shouldUpdate={(prev, curr) => prev.hasCod !== curr.hasCod}>
        {({ getFieldValue, setFieldsValue }) => (
          <div
            style={{
              background: "#FFF0F0",
              borderRadius: 8,
              padding: "16px 20px",
              marginTop: 8,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#161734",
                    marginBottom: 4,
                  }}
                >
                  Pago contra entrega (PCE)
                </div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>
                  El cliente paga el monto que indiques al momento de la entrega
                </div>
              </div>
              <Form.Item
                name="hasCod"
                valuePropName="checked"
                style={{ marginBottom: 0 }}
              >
                <Switch
                  onChange={(checked) => {
                    if (!checked) {
                      setFieldsValue({ codAmount: undefined });
                    }
                  }}
                />
              </Form.Item>
            </div>

            {getFieldValue("hasCod") && (
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14, color: "#161734", fontWeight: 500 }}>$</span>
                <Form.Item
                  name="codAmount"
                  rules={[{ required: true, message: "Monto requerido" }]}
                  style={{ marginBottom: 0, flex: 1 }}
                >
                  <Input placeholder="0.00" />
                </Form.Item>
              </div>
            )}
          </div>
        )}
      </Form.Item>
    </div>
  );
}
