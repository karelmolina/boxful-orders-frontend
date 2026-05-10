"use client";

import { Form, InputNumber, Input, Button, Space } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import type { ProductItem } from "@/types/orders";

interface ProductCardProps {
  record: ProductItem;
  index: number;
  onRemove: (index: number) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ProductCard({ record, index, onRemove }: ProductCardProps) {
  return (
    <div
      style={{
        background: "#FFF",
        border: "1px solid #E8E8E8",
        borderRadius: 8,
        padding: "16px 20px",
        marginBottom: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 600, color: "#161734" }}>
          Producto {index + 1}
        </span>
        <Button
          type="text"
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => onRemove(index)}
        >
          Eliminar
        </Button>
      </div>

      <Form.Item
        name={["products", index, "length"]}
        rules={[{ required: true, message: "Largo requerido" }]}
        style={{ marginBottom: 10 }}
      >
        <Space.Compact style={{ width: "100%" }}>
          <InputNumber
            placeholder="Largo (cm)"
            min={0.01}
            max={300}
            style={{ width: "100%" }}
          />
          <Input
            style={{ width: 50, textAlign: "center" }}
            disabled
            defaultValue="cm"
          />
        </Space.Compact>
      </Form.Item>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: 10,
        }}
      >
        <Form.Item
          name={["products", index, "height"]}
          rules={[{ required: true, message: "Alto requerido" }]}
          style={{ marginBottom: 0 }}
        >
          <InputNumber
            placeholder="Alto (cm)"
            min={0.01}
            max={300}
            style={{ width: "100%" }}
          />
        </Form.Item>

        <Form.Item
          name={["products", index, "width"]}
          rules={[{ required: true, message: "Ancho requerido" }]}
          style={{ marginBottom: 0 }}
        >
          <InputNumber
            placeholder="Ancho (cm)"
            min={0.01}
            max={300}
            style={{ width: "100%" }}
          />
        </Form.Item>

        <Form.Item
          name={["products", index, "weight"]}
          rules={[{ required: true, message: "Peso requerido" }]}
          style={{ marginBottom: 0 }}
        >
          <InputNumber
            placeholder="Peso (lbs)"
            min={0.01}
            max={500}
            style={{ width: "100%" }}
          />
        </Form.Item>

        <Form.Item
          name={["products", index, "content"]}
          rules={[{ required: true, message: "Contenido requerido" }]}
          style={{ marginBottom: 0 }}
        >
          <Input placeholder="Contenido" />
        </Form.Item>
      </div>
    </div>
  );
}