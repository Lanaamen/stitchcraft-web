import { NextResponse, type NextRequest } from "next/server";

// Pages you must be logged in to see
const protectedPaths = ["/patterns", "/projects"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token");

  // Is the user trying to open a protected page?
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

  // No token → send to login
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Already logged in → no need to see login/register
  if (token && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/patterns", request.url));
  }

  // Otherwise: let the user in
  return NextResponse.next();
}

// Which addresses the proxy should check (skips images, css etc.)
export const config = {
  matcher: ["/patterns/:path*", "/projects/:path*", "/login", "/register"],
};
