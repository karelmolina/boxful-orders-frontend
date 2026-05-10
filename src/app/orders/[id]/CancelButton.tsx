"use client";

import { useState } from "react";
import { Button, App } from "antd";
import { cancelOrderAction } from "./actions";

interface CancelButtonProps {
  id: string;
  initialStatus: string;
}

export function CancelButton({ id, initialStatus }: CancelButtonProps) {
  const [status, setStatus] = useState(initialStatus);
  const [loading, setLoading] = useState(false);
  const { message } = App.useApp();

  if (status !== "PENDING") {
    return null;
  }

  const handleCancel = async () => {
    setLoading(true);
    const result = await cancelOrderAction(id);
    if (result.success) {
      message.success("Orden cancelada exitosamente.");
      setStatus("CANCELLED");
    } else {
      message.error(result.message);
    }
    setLoading(false);
  };

  return (
    <Button danger loading={loading} onClick={handleCancel}>
      Cancelar orden
    </Button>
  );
}
