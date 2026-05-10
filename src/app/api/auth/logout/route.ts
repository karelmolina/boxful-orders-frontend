import { NextResponse } from "next/server";
import { COOKIE_NAME, getCookieDefaults } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(COOKIE_NAME, "", {
    ...getCookieDefaults(),
    maxAge: 0,
  });
  return response;
}
