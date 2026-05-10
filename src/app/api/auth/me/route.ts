import { NextRequest, NextResponse } from "next/server";
import { verifyToken, COOKIE_NAME } from "@/lib/auth";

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
    const response = NextResponse.json(
      { isAuthenticated: false, user: null },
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

  return NextResponse.json({
    isAuthenticated: true,
    user: claims,
  });
}
