import { cookies } from "next/headers";

// Reads the user name from inside the JWT, just to say hi on the home page.
// This does NOT check that the token is real the API does that on every call.
export async function getUserName(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    // A JWT is three parts: header.payload.signature – the middle one holds the claims
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString()
    );
    return payload.name ?? null; // "name" = UserName, set in TokenService
  } catch {
    return null;
  }
}
