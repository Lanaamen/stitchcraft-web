import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; // GET if you leave it out
  body?: unknown; // An object; it's turned into JSON here
};

// Calls the API with the user's token. Use it for everything that needs login.
// Example: await apiFetch("/api/patterns")
// Example: await apiFetch("/api/patterns", { method: "POST", body: { title: "Cardigan" } })
export async function apiFetch(path: string, options: ApiOptions = {}) {
  // 1. Read the token from the cookie ("the ID-badge")
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // No token at all → redirect to login
  if (!token) redirect("/login");

  // 2. Call the API with the token in the Authorization header
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    // The API is not reachable (e.g. Render is asleep)
    throw new Error("Could not reach the server. Try again in a minute.");
  }

  // 3. The token has expired or is wrong → clear it and redirects to login
  if (res.status === 401) redirect("/logout");

  return res;
}

// ---------- READING THE ANSWER ----------

// Use instead of res.json(). If Render is asleep it can send back an HTML page,
// and then res.json() crashes. This shows a friendly message instead.
export async function readJson<T = any>(res: Response): Promise<T> {
  const text = await res.text();

  // Empty answer, e.g. 204 No Content
  if (!text) return null as T;

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error("The server is still waking up. Try again in a minute.");
  }
}
