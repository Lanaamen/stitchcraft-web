import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// GET /logout – removes the token and sends the user to login
export async function GET(request: Request) {
  const cookieStore = await cookies();
  cookieStore.delete("token");
  return NextResponse.redirect(new URL("/login", request.url));
}
