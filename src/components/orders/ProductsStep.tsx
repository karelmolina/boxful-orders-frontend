"use client";

import { useState } from "react";
import { InputNumber, Input, Button, Space } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ProductItem } from "@/types/orders";

function PackageIcon() {
  return (
    <svg width="27" height="28" viewBox="0 0 27 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.4728 23.5312L5.74728 19.5C5.46196 19.3333 5.24287 19.1042 5.09001 18.8125C4.93716 18.5208 4.86073 18.2083 4.86073 17.875V9.84375C4.86073 9.51042 4.93716 9.19792 5.09001 8.90625C5.24287 8.61458 5.46196 8.38542 5.74728 8.21875L12.5034 4.125C12.7887 3.95833 13.1046 3.875 13.4511 3.875C13.7976 3.875 14.1135 3.95833 14.3988 4.125L21.1549 8.21875C21.4402 8.38542 21.6593 8.61458 21.8122 8.90625C21.965 9.19792 22.0414 9.51042 22.0414 9.84375V17.875C22.0414 18.2083 21.9599 18.5208 21.7969 18.8125C21.6338 19.1042 21.4096 19.3333 21.1243 19.5L14.3071 23.5312C14.0217 23.6979 13.716 23.7812 13.3899 23.7812C13.0639 23.7812 12.7582 23.6979 12.4728 23.5312ZM0 5.90625V3.5C0 2.54167 0.336277 1.71875 1.00883 1.03125C1.68139 0.34375 2.48641 0 3.42391 0H5.77785V1.875H3.42391C2.97554 1.875 2.59851 2.03125 2.2928 2.34375C1.98709 2.65625 1.83424 3.04167 1.83424 3.5V5.90625H0ZM3.42391 27.5C2.48641 27.5 1.68139 27.1562 1.00883 26.4688C0.336277 25.7812 0 24.9583 0 24V21.5938H1.83424V24C1.83424 24.4583 1.98709 24.8438 2.2928 25.1562C2.59851 25.4688 2.97554 25.625 3.42391 25.625H5.77785V27.5H3.42391ZM21.1243 27.375V25.5H23.4783C23.9266 25.5 24.3037 25.3438 24.6094 25.0312C24.9151 24.7188 25.0679 24.3333 25.0679 23.875V21.4688H26.9022V23.875C26.9022 24.8333 26.5659 25.6562 25.8933 26.3438C25.2208 27.0313 24.4158 27.375 23.4783 27.375H21.1243ZM25.0679 5.90625V3.5C25.0679 3.04167 24.9151 2.65625 24.6094 2.34375C24.3037 2.03125 23.9266 1.875 23.4783 1.875H21.1243V0H23.4783C24.4158 0 25.2208 0.34375 25.8933 1.03125C26.5659 1.71875 26.9022 2.54167 26.9022 3.5V5.90625H25.0679ZM7.64266 9.25L6.72554 9.8125V10.9688L12.534 14.375V21.375L13.4511 21.9375L14.3682 21.375V14.375L20.2072 10.9688V9.8125L19.2595 9.25L13.4511 12.6875L7.64266 9.25Z" fill="#ACB3C5" />
    </svg>
  );
}

interface ProductsStepProps {
  products: ProductItem[];
  onProductsChange: (products: ProductItem[]) => void;
}

interface FormErrors {
  length?: string;
  height?: string;
  width?: string;
  weight?: string;
  content?: string;
}

export function ProductsStep({ products, onProductsChange }: ProductsStepProps) {
  const [draft, setDraft] = useState({
    length: undefined as number | undefined,
    height: undefined as number | undefined,
    width: undefined as number | undefined,
    weight: undefined as number | undefined,
    content: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleAdd = () => {
    const newErrors: FormErrors = {};

    if (!draft.length || draft.length <= 0) {
      newErrors.length = "Requerido";
    }
    if (!draft.height || draft.height <= 0) {
      newErrors.height = "Requerido";
    }
    if (!draft.width || draft.width <= 0) {
      newErrors.width = "Requerido";
    }
    if (!draft.weight || draft.weight <= 0) {
      newErrors.weight = "Requerido";
    }
    if (!draft.content.trim()) {
      newErrors.content = "Requerido";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const product: ProductItem = {
      length: draft.length!,
      height: draft.height!,
      width: draft.width!,
      weight: draft.weight!,
      content: draft.content.trim(),
    };

    onProductsChange([...products, product]);
    setDraft({
      length: undefined,
      height: undefined,
      width: undefined,
      weight: undefined,
      content: "",
    });
    setErrors({});
  };

  const handleRemove = (index: number) => {
    onProductsChange(products.filter((_, i) => i !== index));
  };

  const errorStyle = {
    color: "#EF4444",
    fontSize: 12,
    marginTop: 4,
  };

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
          Agrega tus productos
        </span>
      </div>

      {/* Add product panel */}
      <div
        style={{
          background: "#F8F9FA",
          borderRadius: 12,
          padding: "24px 32px",
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "40px 100px 100px 100px 120px 1fr",
            gap: 9,
            alignItems: "start",
          }}
        >
          {/* Icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              paddingTop: 24,
            }}
          >
            <PackageIcon />
          </div>

          {/* Largo */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#161734",
                marginBottom: 6,
              }}
            >
              Largo
            </label>
            <Space.Compact style={{ width: "100%" }}>
              <InputNumber
                min={0.01}
                max={300}
                placeholder="0"
                value={draft.length}
                onChange={(value) => {
                  setDraft((prev) => ({ ...prev, length: value ?? undefined }));
                  if (errors.length) setErrors((prev) => ({ ...prev, length: undefined }));
                }}
                style={{ width: "calc(100% - 30px)" }}
              />
              <Input
                style={{ width: 60, textAlign: "center", color: "#9CA3AF" }}
                disabled
                defaultValue="cm"
              />
            </Space.Compact>
            {errors.length && <div style={errorStyle}>{errors.length}</div>}
          </div>

          {/* Alto */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#161734",
                marginBottom: 6,
              }}
            >
              Alto
            </label>
            <Space.Compact style={{ width: "100%" }}>
              <InputNumber
                min={0.01}
                max={300}
                placeholder="0"
                value={draft.height}
                onChange={(value) => {
                  setDraft((prev) => ({ ...prev, height: value ?? undefined }));
                  if (errors.height) setErrors((prev) => ({ ...prev, height: undefined }));
                }}
                style={{ width: "calc(100% - 32px)" }}
              />
              <Input
                style={{ width: 60, textAlign: "center", color: "#9CA3AF" }}
                disabled
                defaultValue="cm"
              />
            </Space.Compact>
            {errors.height && <div style={errorStyle}>{errors.height}</div>}
          </div>

          {/* Ancho */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#161734",
                marginBottom: 6,
              }}
            >
              Ancho
            </label>
            <Space.Compact style={{ width: "100%" }}>
              <InputNumber
                min={0.01}
                max={300}
                placeholder="0"
                value={draft.width}
                onChange={(value) => {
                  setDraft((prev) => ({ ...prev, width: value ?? undefined }));
                  if (errors.width) setErrors((prev) => ({ ...prev, width: undefined }));
                }}
                style={{ width: "calc(100% - 32px)" }}
              />
              <Input
                style={{ width: 60, textAlign: "center", color: "#9CA3AF" }}
                disabled
                defaultValue="cm"
              />
            </Space.Compact>
            {errors.width && <div style={errorStyle}>{errors.width}</div>}
          </div>

          {/* Peso */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#161734",
                marginBottom: 6,
              }}
            >
              Peso en libras
            </label>
            <InputNumber
              min={0.01}
              max={500}
              placeholder="0"
              value={draft.weight}
              onChange={(value) => {
                setDraft((prev) => ({ ...prev, weight: value ?? undefined }));
                if (errors.weight) setErrors((prev) => ({ ...prev, weight: undefined }));
              }}
              style={{ width: "100%" }}
            />
            {errors.weight && <div style={errorStyle}>{errors.weight}</div>}
          </div>

          {/* Contenido */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#161734",
                marginBottom: 6,
              }}
            >
              Contenido
            </label>
            <Input
              placeholder="Ej: iPhone 14 pro Max"
              value={draft.content}
              onChange={(e) => {
                setDraft((prev) => ({ ...prev, content: e.target.value }));
                if (errors.content) setErrors((prev) => ({ ...prev, content: undefined }));
              }}
              style={{ width: "100%" }}
            />
            {errors.content && <div style={errorStyle}>{errors.content}</div>}
          </div>
        </div>

        {/* Add button */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
          <Button
            onClick={handleAdd}
            style={{
              height: 40,
              padding: "0 24px",
              borderRadius: 8,
              border: "1px solid #E5E7EB",
              background: "#FFF",
              color: "#374151",
              fontSize: 14,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            Agregar
            <PlusOutlined />
          </Button>
        </div>
      </div>

      {/* Products list */}
      {products.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {products.map((product, index) => (
            <div
              key={index}
              style={{
                background: "#FFF",
                border: "1px solid #73BD28",
                borderRadius: 12,
                padding: "16px 24px",
                display: "grid",
                gridTemplateColumns: "120px 1fr 40px 240px 48px",
                gap: 16,
                alignItems: "center",
              }}
            >
              {/* Peso */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#161734",
                    marginBottom: 4,
                  }}
                >
                  Peso en libras
                </label>
                <div
                  style={{
                    padding: "8px 12px",
                    background: "#FFF",
                    border: "1px solid #E5E7EB",
                    borderRadius: 6,
                    fontSize: 13,
                    color: "#374151",
                  }}
                >
                  {product.weight} libras
                </div>
              </div>

              {/* Contenido */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#161734",
                    marginBottom: 4,
                  }}
                >
                  Contenido
                </label>
                <div
                  style={{
                    padding: "8px 12px",
                    background: "#FFF",
                    border: "1px solid #E5E7EB",
                    borderRadius: 6,
                    fontSize: 13,
                    color: "#374151",
                  }}
                >
                  {product.content}
                </div>
              </div>

              {/* Icon */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PackageIcon />
              </div>

              {/* Dimensiones */}
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#161734",
                      marginBottom: 4,
                    }}
                  >
                    Largo
                  </label>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        padding: "6px 10px",
                        background: "#FFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "6px 0 0 6px",
                        fontSize: 12,
                        color: "#374151",
                        minWidth: 40,
                        textAlign: "center",
                      }}
                    >
                      {product.length}
                    </div>
                    <div
                      style={{
                        padding: "6px 8px",
                        background: "#F9FAFB",
                        border: "1px solid #E5E7EB",
                        borderLeft: "none",
                        borderRadius: "0 6px 6px 0",
                        fontSize: 11,
                        color: "#9CA3AF",
                      }}
                    >
                      cm
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#161734",
                      marginBottom: 4,
                    }}
                  >
                    Alto
                  </label>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        padding: "6px 10px",
                        background: "#FFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "6px 0 0 6px",
                        fontSize: 12,
                        color: "#374151",
                        minWidth: 40,
                        textAlign: "center",
                      }}
                    >
                      {product.height}
                    </div>
                    <div
                      style={{
                        padding: "6px 8px",
                        background: "#F9FAFB",
                        border: "1px solid #E5E7EB",
                        borderLeft: "none",
                        borderRadius: "0 6px 6px 0",
                        fontSize: 11,
                        color: "#9CA3AF",
                      }}
                    >
                      cm
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#161734",
                      marginBottom: 4,
                    }}
                  >
                    Ancho
                  </label>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        padding: "6px 10px",
                        background: "#FFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "6px 0 0 6px",
                        fontSize: 12,
                        color: "#374151",
                        minWidth: 40,
                        textAlign: "center",
                      }}
                    >
                      {product.width}
                    </div>
                    <div
                      style={{
                        padding: "6px 8px",
                        background: "#F9FAFB",
                        border: "1px solid #E5E7EB",
                        borderLeft: "none",
                        borderRadius: "0 6px 6px 0",
                        fontSize: 11,
                        color: "#9CA3AF",
                      }}
                    >
                      cm
                    </div>
                  </div>
                </div>
              </div>

              {/* Delete button */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <button
                  onClick={() => handleRemove(index)}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    border: "1px solid #E5E7EB",
                    background: "#FFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <DeleteOutlined style={{ fontSize: 18, color: "#EF4444" }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
