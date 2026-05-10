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

function clearAuthCookie(): { "Set-Cookie": string } {
  const secure = process.env.NODE_ENV === "production";
  const cookieValue = `${COOKIE_NAME}=; HttpOnly; SameSite=lax; Path=/; Max-Age=0${secure ? "; Secure" : ""}`;
  return { "Set-Cookie": cookieValue };
}

export async function GET(request: NextRequest) {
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
    return NextResponse.json(
      { message: "Sesión inválida. Iniciá sesión de nuevo." },
      { status: 401, headers: clearAuthCookie() }
    );
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { message: sanitizeBackendError(res.status, data) },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Error de conexión. Intentá de nuevo." },
      { status: 500 }
    );
  }
}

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
    return NextResponse.json(
      { message: "Sesión inválida. Iniciá sesión de nuevo." },
      { status: 401, headers: clearAuthCookie() }
    );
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

    const res = await fetch(`${BACKEND_URL}/api/orders`, {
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
