"use client";

import { useEffect, useState } from "react";
import { Typography } from "antd";
import { WalletOutlined } from "@ant-design/icons";
import type { SettlementTotalResponse } from "@/types/orders";

const { Text } = Typography;

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-SV", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function SettlementBadge() {
  const [data, setData] = useState<SettlementTotalResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/orders/settlement/total", {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((result: SettlementTotalResponse) => {
        if (!cancelled) {
          setData(result);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (isLoading || !data) {
    return null;
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 16px",
        background: "#EFFDF4",
        borderRadius: 8,
        border: "1px solid #73BD28",
      }}
    >
      <WalletOutlined style={{ fontSize: 18, color: "#73BD28" }} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
        <Text style={{ fontSize: 12, color: "#4E4C4C" }}>
          Monto a liquidar
        </Text>
        <Text strong style={{ fontSize: 14, color: "#161734" }}>
          {formatCurrency(data.totalSettlement)}
        </Text>
      </div>
    </div>
  );
}
