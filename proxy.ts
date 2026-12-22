import { NextResponse, type NextRequest } from "next/server";

// Pages you must be logged in to see
const protectedPaths = ["/home", "/patterns", "/projects", "/profile"];

// Pages that make no sense when you're already logged in
const loggedOutOnlyPaths = ["/", "/login", "/register"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token");

  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

  // No token → log in first
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Already logged in → straight to your home page
  if (token && loggedOutOnlyPaths.includes(pathname)) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/home",
    "/patterns/:path*",
    "/projects/:path*",
    "/login",
    "/register",
  ],
};
