import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@/lib/validation";
import { checkRateLimit, getRateLimitHeaders, sanitizeBackendError } from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const rateLimitKey = `register:${ip}`;
  const rateLimit = checkRateLimit(rateLimitKey);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "Demasiados intentos. Probá más tarde." },
      { status: 429, headers: getRateLimitHeaders(false, rateLimit.retryAfter) }
    );
  }

  try {
    const body = await request.json();

    const parseResult = registerSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { message: "Datos inválidos. Revisá los campos.", errors: parseResult.error.flatten() },
        { status: 400 }
      );
    }

    const res = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parseResult.data),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { message: sanitizeBackendError(res.status, data) },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { message: "Error interno. Intentá más tarde." },
      { status: 500 }
    );
  }
}
