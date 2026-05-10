"use client";

import { AppLayout } from "@/components/layout/AppLayout";

export function OrderDetailClient({ children }: { children: React.ReactNode }) {
  return (
    <AppLayout title="Detalle de orden">
      {children}
    </AppLayout>
  );
}
