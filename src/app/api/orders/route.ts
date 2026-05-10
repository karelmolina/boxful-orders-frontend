import { NextRequest, NextResponse } from "next/server";
import { orderSchema } from "@/lib/validation";
import {
  checkRateLimit,
  getRateLimitHeaders,
  sanitizeBackendError,
  verifyToken,
  COOKIE_NAME,
} from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const rateLimitKey = `orders:${ip}`;
  const rateLimit = checkRateLimit(rateLimitKey, 10, 60_000); // 10 requests/min

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "Demasiados intentos. Probá más tarde." },
      {
        status: 429,
        headers: getRateLimitHeaders(false, rateLimit.retryAfter),
      }
    );
  }

  // Auth verification
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.json(
      { message: "No autorizado. Iniciá sesión primero." },
      { status: 401 }
    );
  }

  const claims = await verifyToken(token);
  if (!claims) {
    const response = NextResponse.json(
      { message: "Sesión inválida. Iniciá sesión de nuevo." },
      { status: 401 }
    );
    response.cookies.set(COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });
    return response;
  }

  try {
    const body = await request.json();
    const parseResult = orderSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          message: "Datos inválidos. Revisá los campos.",
          errors: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const res = await fetch(`${BACKEND_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(parseResult.data),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { message: sanitizeBackendError(res.status, data) },
        { status: res.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Error de conexión. Intentá de nuevo." },
      { status: 500 }
    );
  }
}
