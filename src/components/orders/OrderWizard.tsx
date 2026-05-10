"use client";

import { useState } from "react";
import { Form, Button, App } from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined, SendOutlined } from "@ant-design/icons";
import { ShippingStep } from "./ShippingStep";
import { ProductsStep } from "./ProductsStep";
import { createOrderAction } from "@/app/orders/create/actions";
import type { OrderFormData, CreateOrderInput, ProductItem } from "@/types/orders";

export function OrderWizard() {
  const [currentStep, setCurrentStep] = useState<0 | 1>(0);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<ProductItem[]>([]);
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
      if (products.length === 0) {
        message.error("Agregá al menos un producto.");
        return;
      }

      const values = form.getFieldsValue(true);

      if (!values.scheduledDate?.isValid?.()) {
        message.error("Fecha de entrega inválida.");
        return;
      }

      const orderData: CreateOrderInput = {
        pickupAddress: values.pickupAddress,
        scheduledDate: values.scheduledDate.toISOString(),
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        countryCode: values.countryCode || "+503",
        phone: values.phone,
        deliveryAddress: values.deliveryAddress,
        department: values.department,
        municipality: values.municipality,
        zipCode: "0000",
        hasCod: values.hasCod,
        expectedAmount:
          values.hasCod && values.codAmount != null
            ? Number(values.codAmount)
            : undefined,
        products,
      };

      setLoading(true);
      const result = await createOrderAction(orderData);
      if (result.success) {
        message.success("Orden creada exitosamente.");
        form.resetFields();
        setProducts([]);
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
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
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
        <Form form={form} layout="vertical">
          {/* Step 1: Shipping */}
          <div style={{ display: currentStep === 0 ? undefined : "none" }}>
            <ShippingStep />
          </div>

          {/* Step 2: Products */}
          <div style={{ display: currentStep === 1 ? undefined : "none" }}>
            <ProductsStep
              products={products}
              onProductsChange={setProducts}
            />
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
                iconPlacement="end"
                onClick={handleNext}
                style={{ borderRadius: 8 }}
              >
                Siguiente
              </Button>
            ) : (
              <Button
                type="primary"
                icon={<SendOutlined />}
                iconPlacement="end"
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
  );
}
