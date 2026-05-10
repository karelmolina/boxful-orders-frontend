import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation";
import { checkRateLimit, getRateLimitHeaders, getCookieDefaults, COOKIE_NAME, sanitizeBackendError } from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const rateLimitKey = `login:${ip}`;
  const rateLimit = checkRateLimit(rateLimitKey);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "Demasiados intentos. Probá más tarde." },
      { status: 429, headers: getRateLimitHeaders(false, rateLimit.retryAfter) }
    );
  }

  try {
    const body = await request.json();
    const parseResult = loginSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { message: "Datos inválidos. Revisá los campos." },
        { status: 400 }
      );
    }

    const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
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

    const token = data.access_token;
    
    // Fetch user profile to get name
    let userName = null;
    try {
      const profileRes = await fetch(`${BACKEND_URL}/api/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (profileRes.ok) {
        const profile = await profileRes.json();
        userName = profile.name || profile.fullName || profile.firstName || null;
      }
    } catch {
      // Profile fetch failed, continue without name
    }

    const opts = getCookieDefaults();
    const cookieValue = `${COOKIE_NAME}=${token}; HttpOnly; SameSite=${opts.sameSite}; Path=${opts.path}; Max-Age=${opts.maxAge}${opts.secure ? '; Secure' : ''}`;
    
    return NextResponse.json(
      { 
        success: true,
        user: {
          email: parseResult.data.email,
          name: userName,
        }
      },
      {
        headers: {
          'Set-Cookie': cookieValue,
        },
      }
    );
  } catch {
    return NextResponse.json(
      { message: "Error interno. Intentá más tarde." },
      { status: 500 }
    );
  }
}
