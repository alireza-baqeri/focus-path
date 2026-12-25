import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

/**
 * Next.js 16 Proxy (replacement for deprecated middleware.ts).
 *
 * Lightweight pre-render protection for authenticated application routes.
 * Decrypts the Auth.js v5 JWE session cookie directly without importing
 * Prisma or the Neon serverless WebSocket adapter.
 *
 * Server Components and API Route Handlers still enforce `auth()` checks
 * as defense in depth.
 */
export async function proxy(req: NextRequest) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const forwardedProto = req.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const secureCookie =
    forwardedProto === "https" || req.nextUrl.protocol === "https:";

  const token = await getToken({
    req,
    secret,
    secureCookie,
  });

  if (!token?.sub) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/timetable/:path*",
    "/courses/:path*",
    "/analytics/:path*",
    "/settings/:path*",
  ],
};
