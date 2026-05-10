"use client";

import { Form, InputNumber, Button, Checkbox } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import type { FormInstance } from "antd";
import { ProductCard } from "./ProductCard";

interface ProductsStepProps {
  form: FormInstance;
}

export function ProductsStep({ form }: ProductsStepProps) {
  return (
    <div>
      {/* Products Section */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 16,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 600, color: "#161734" }}>
            Detalle de productos
          </span>
        </div>

        <Form.List name="products">
          {(fields, { add, remove }) => (
            <div>
              {fields.map(({ key, name }) => (
                <ProductCard
                  key={key}
                  record={form.getFieldValue("products")?.[name] ?? {}}
                  index={name}
                  onRemove={(idx) => remove(idx)}
                />
              ))}

              <Button
                type="dashed"
                onClick={() => add()}
                icon={<PlusOutlined />}
                block
                style={{
                  height: 44,
                  fontSize: 14,
                  color: "#2E49CE",
                  borderColor: "#2E49CE",
                }}
              >
                Agregar producto
              </Button>
            </div>
          )}
        </Form.List>
      </div>

      {/* COD Section */}
      <div
        style={{
          background: "#F8F9FA",
          border: "1px solid #E8E8E8",
          borderRadius: 8,
          padding: "16px 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 600, color: "#161734" }}>
            Pago contra entrega (COD)
          </span>
        </div>

        <Form.Item
          name="hasCod"
          valuePropName="checked"
          style={{ marginBottom: 12 }}
        >
          <Checkbox>Activar pago contra entrega</Checkbox>
        </Form.Item>

        <Form.Item noStyle shouldUpdate={(prev, curr) => prev.hasCod !== curr.hasCod}>
          {({ getFieldValue }) =>
            getFieldValue("hasCod") ? (
              <Form.Item
                name="codAmount"
                label="Monto a cobrar ($)"
                rules={[{ required: true, message: "Monto requerido" }]}
                style={{ marginBottom: 0 }}
              >
                <InputNumber
                  placeholder="0.00"
                  min={0.01}
                  precision={2}
                  prefix="$"
                  style={{ width: 200 }}
                />
              </Form.Item>
            ) : null
          }
        </Form.Item>
      </div>
    </div>
  );
}