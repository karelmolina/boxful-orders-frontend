"use client";

import { Form, Button } from "antd";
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


    </div>
  );
}