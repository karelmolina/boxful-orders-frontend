"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { OrderWizard } from "@/components/orders/OrderWizard";

export default function CreateOrderPage() {
  return (
    <AppLayout title="Crear orden">
      <OrderWizard />
    </AppLayout>
  );
}
