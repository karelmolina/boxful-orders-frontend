"use client";

import { useState } from "react";
import { Form, Button, App } from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined, SendOutlined } from "@ant-design/icons";
import { ShippingStep } from "./ShippingStep";
import { ProductsStep } from "./ProductsStep";
import { createOrderAction } from "@/app/orders/create/actions";
import type { OrderFormData } from "@/types/orders";

export function OrderWizard() {
  const [currentStep, setCurrentStep] = useState<0 | 1>(0);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<OrderFormData>();
  const { message } = App.useApp();

  const handleNext = async () => {
    try {
      await form.validateFields([
        "pickupAddress",
        "scheduledDate",
        "firstName",
        "lastName",
        "email",
        "phone",
        "deliveryAddress",
        "department",
        "municipality",
      ]);
      setCurrentStep(1);
    } catch {
      message.error("Por favor completá todos los campos requeridos.");
    }
  };

  const handleBack = () => {
    setCurrentStep(0);
  };

  const handleSubmit = async () => {
    try {
      const values = form.getFieldsValue(true);

      if (!values.products || values.products.length === 0) {
        message.error("Agrega al menos un producto.");
        return;
      }

      const allProductsValid = values.products.every(
        (p: { length?: number; height?: number; width?: number; weight?: number; content?: string }) =>
          p?.length && p?.height && p?.width && p?.weight && p?.content
      );
      if (!allProductsValid) {
        message.error("Completá todos los datos de cada producto.");
        return;
      }

      setLoading(true);
      const result = await createOrderAction(values as OrderFormData);
      if (result.success) {
        message.success("Orden creada exitosamente.");
        form.resetFields();
        setCurrentStep(0);
      } else {
        message.error(result.message);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error al crear la orden. Intentá de nuevo.";
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "#F8F9FA",
        minHeight: "100vh",
        padding: "40px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        {/* Title */}
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#161734",
              margin: "0 0 8px 0",
            }}
          >
            Crea una orden
          </h1>
          <p style={{ fontSize: 14, color: "#6B7280", margin: 0, lineHeight: 1.5 }}>
            Dale una ventaja competitiva a tu negocio con entregas{" "}
            <strong style={{ color: "#2E49CE" }}>el mismo día</strong> (Área Metropolitana) y{" "}
            <strong style={{ color: "#2E49CE" }}>el día siguiente</strong> a nivel nacional
          </p>
        </div>

        {/* Form card */}
        <div
          style={{
            background: "#FFF",
            borderRadius: 12,
            padding: "32px 40px",
            boxShadow: "0 1px 3px 0 rgba(0,0,0,0.08)",
          }}
        >
          <Form
            form={form}
            layout="vertical"
            initialValues={{ products: [{ length: undefined, height: undefined, width: undefined, weight: undefined, content: "" }] }}
          >
            {/* Step 1: Shipping */}
            <div style={{ display: currentStep === 0 ? undefined : "none" }}>
              <ShippingStep />
            </div>

            {/* Step 2: Products */}
            <div style={{ display: currentStep === 1 ? undefined : "none" }}>
              <ProductsStep form={form} />
            </div>

            {/* Navigation buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: currentStep === 0 ? "flex-end" : "space-between",
                marginTop: 32,
                paddingTop: 24,
                borderTop: "1px solid #EDEDED",
              }}
            >
              {currentStep === 1 && (
                <Button
                  icon={<ArrowLeftOutlined />}
                  onClick={handleBack}
                  style={{ borderRadius: 8 }}
                >
                  Regresar
                </Button>
              )}

              {currentStep === 0 ? (
                <Button
                  type="primary"
                  icon={<ArrowRightOutlined />}
                  iconPosition="end"
                  onClick={handleNext}
                  style={{ borderRadius: 8 }}
                >
                  Siguiente
                </Button>
              ) : (
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  iconPosition="end"
                  loading={loading}
                  onClick={handleSubmit}
                  style={{ borderRadius: 8 }}
                >
                  Enviar orden
                </Button>
              )}
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}