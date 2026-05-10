import { NextRequest, NextResponse } from "next/server";
import {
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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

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
    const res = await fetch(`${BACKEND_URL}/api/orders/${id}`, {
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
