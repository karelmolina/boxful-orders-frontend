import { jwtVerify } from "jose";

export const COOKIE_NAME = "auth_token";

export interface AuthCookieOptions {
  httpOnly: true;
  secure: boolean;
  sameSite: "lax";
  maxAge: number;
  path: string;
}

export function getCookieDefaults(): AuthCookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  };
}

export async function verifyToken(token: string): Promise<{
  sub: string;
  email: string;
  name?: string;
} | null> {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("JWT_SECRET is not set");
    return null;
  }

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
      {
        clockTolerance: 60,
      }
    );

    return {
      sub: String(payload.sub ?? ""),
      email: String(payload.email ?? ""),
      name: payload.name ? String(payload.name) : undefined,
    };
  } catch {
    return null;
  }
}

interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Cleanup expired entries every 5 minutes to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    const validTimestamps = entry.timestamps.filter(
      (ts) => now - ts < 60_000
    );
    if (validTimestamps.length === 0) {
      rateLimitStore.delete(key);
    } else {
      entry.timestamps = validTimestamps;
    }
  }
}, 5 * 60_000);

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60_000
): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry) {
    rateLimitStore.set(identifier, { timestamps: [now] });
    return { allowed: true };
  }

  // Sliding window: keep only timestamps within the window
  const validTimestamps = entry.timestamps.filter(
    (ts) => now - ts < windowMs
  );

  if (validTimestamps.length >= maxRequests) {
    const oldestTimestamp = validTimestamps[0];
    const retryAfter = Math.ceil((windowMs - (now - oldestTimestamp)) / 1000);
    entry.timestamps = validTimestamps;
    return { allowed: false, retryAfter };
  }

  validTimestamps.push(now);
  entry.timestamps = validTimestamps;
  return { allowed: true };
}

export function sanitizeBackendError(
  status: number,
  data: unknown
): string {
  // Only trust message field from backend if it's a string
  const message =
    data && typeof data === "object" && "message" in data && typeof data.message === "string"
      ? data.message
      : null;

  switch (status) {
    case 400:
      return message || "Datos inválidos. Revisá los campos.";
    case 401:
      return "Credenciales inválidas. Intentá de nuevo.";
    case 403:
      return "No tenés permiso para realizar esta acción.";
    case 404:
      return "Recurso no encontrado.";
    case 409:
      return message || "Ya existe una cuenta con estos datos.";
    case 422:
      return message || "Datos inválidos. Revisá los campos.";
    case 429:
      return "Demasiados intentos. Probá más tarde.";
    case 500:
    default:
      return "Error interno. Intentá más tarde.";
  }
}

export function getRateLimitHeaders(
  allowed: boolean,
  retryAfter?: number
): Record<string, string> {
  if (!allowed && retryAfter) {
    return {
      "Retry-After": String(retryAfter),
    };
  }
  return {};
}
