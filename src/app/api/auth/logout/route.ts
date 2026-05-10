import { NextResponse } from "next/server";
import { COOKIE_NAME, getCookieDefaults } from "@/lib/auth";

export async function POST() {
  const opts = getCookieDefaults();
  const cookieValue = `${COOKIE_NAME}=; HttpOnly; SameSite=${opts.sameSite}; Path=${opts.path}; Max-Age=0${opts.secure ? '; Secure' : ''}`;

  return NextResponse.json(
    { success: true },
    {
      headers: {
        'Set-Cookie': cookieValue,
      },
    }
  );
}
