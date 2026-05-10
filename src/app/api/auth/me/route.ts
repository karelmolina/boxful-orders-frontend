import { NextRequest, NextResponse } from "next/server";
import { verifyToken, COOKIE_NAME } from "@/lib/auth";
import { BACKEND_URL } from "@/lib/config";

function clearAuthCookie(): { 'Set-Cookie': string } {
  const secure = process.env.NODE_ENV === "production";
  const cookieValue = `${COOKIE_NAME}=; HttpOnly; SameSite=lax; Path=/; Max-Age=0${secure ? '; Secure' : ''}`;
  return { 'Set-Cookie': cookieValue };
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json(
      { isAuthenticated: false, user: null },
      { status: 401 }
    );
  }

  const claims = await verifyToken(token);

  if (!claims) {
    return NextResponse.json(
      { isAuthenticated: false, user: null },
      { status: 401, headers: clearAuthCookie() }
    );
  }

  // Fetch user profile from backend to get name and additional info
  try {
    const profileRes = await fetch(`${BACKEND_URL}/api/auth/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (profileRes.ok) {
      const profile = await profileRes.json();
      return NextResponse.json({
        isAuthenticated: true,
        user: {
          sub: claims.sub,
          email: claims.email,
          name: profile.name || profile.fullName || profile.firstName || null,
        },
      });
    }
  } catch {
    // If profile fetch fails, fall back to JWT claims only
  }

  return NextResponse.json({
    isAuthenticated: true,
    user: {
      sub: claims.sub,
      email: claims.email,
      name: null,
    },
  });
}
