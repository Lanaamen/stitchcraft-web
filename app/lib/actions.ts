"use server"; // Everything in this file runs on the server, never in the browser

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// What the pages get back: a list of errors (empty if all went well)
export type FormState = {
    errors: string[];
};

// Saves the token in a cookie that JavaScript in the browser can't read (httpOnly)
async function saveToken(token: string, expiresAt: string) {
    const cookieStore = await cookies();
    cookieStore.set("token", token, {
        httpOnly: true,                                  // Not readable from JavaScript, so safer
        secure: process.env.NODE_ENV === "production",   // Only over https when online
        sameSite: "lax",                                 // Protects against other sites sending requests
        path: "/",                                       // The cookie works on all pages
        expires: new Date(expiresAt),                    // Disappears at the same time as the token
    });
}

// ---------- REGISTER ----------
export async function register(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    // Get the values from the form (the name="..." on each input)
    const body = {
        userName: formData.get("userName"),
        email: formData.get("email"),
        password: formData.get("password"),
    };

    let res: Response;
    try {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch {
        // The API is not reachable (e.g. Render is asleep)
        return { errors: ["Could not reach the server. Try again."] };
    }

    const data = await res.json();

    if (!res.ok) {
        // Identity errors come as a list, validation errors as an object
        const errors = Array.isArray(data.errors)
            ? data.errors
            : Object.values(data.errors ?? {}).flat();
        return { errors: errors as string[] };
    }

    await saveToken(data.token, data.expiresAt);
    redirect("/patterns"); // Must be outside try/catch
}

// ---------- LOGIN ----------
export async function login(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const body = {
        email: formData.get("email"),
        password: formData.get("password"),
    };

    let res: Response;
    try {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch {
        return { errors: ["Could not reach the server. Try again."] };
    }

    const data = await res.json();

    if (!res.ok) {
        // Wrong email/password: the API sends { error: "..." } (one error)
        // Empty fields: the API sends { errors: { ... } } (validation)
        if (data.error) return { errors: [data.error] };
        return { errors: Object.values(data.errors ?? {}).flat() as string[] };
    }

    await saveToken(data.token, data.expiresAt);
    redirect("/patterns");
}

// ---------- LOGOUT ----------
export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("token"); // Take off the "wristband"
    redirect("/login");
}
