import { NextRequest, NextResponse } from "next/server";
import {
  verifyToken,
  sanitizeBackendError,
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
    const res = await fetch(`${BACKEND_URL}/api/orders/download/csv`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return NextResponse.json(
        { message: sanitizeBackendError(res.status, data) },
        { status: res.status }
      );
    }

    // Stream the CSV response back to the client
    const csvBlob = await res.blob();
    const headers = new Headers();
    headers.set("Content-Type", "text/csv; charset=utf-8");
    headers.set(
      "Content-Disposition",
      'attachment; filename="ordenes.csv"'
    );

    return new NextResponse(csvBlob, {
      status: 200,
      headers,
    });
  } catch {
    return NextResponse.json(
      { message: "Error de conexión. Intentá de nuevo." },
      { status: 500 }
    );
  }
}
