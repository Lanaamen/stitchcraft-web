"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { apiFetch, readJson } from "./api";
import { companions } from "./companions";

export type FormState = {
    errors: string[];
};

// ---------- HELPERS ----------

// Shown in the form when Render answers with an HTML page instead of JSON
const WAKING_UP = "The server is still waking up. Try again in a minute.";

// The token lives in an httpOnly cookie so JavaScript in the browser can't
// read it. Safer than localStorage.
async function saveToken(token: string, expiresAt: string) {
    const cookieStore = await cookies();
    cookieStore.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // localhost has no https
        sameSite: "lax",
        path: "/",
        expires: new Date(expiresAt), // Same lifetime as the JWT from the API
    });
}

// The API sends errors in two shapes: Identity gives a list,
// [ApiController] validation gives an object. This handles both.
function getErrors(data: { errors?: unknown; error?: string }): string[] {
    if (data.error) return [data.error];
    if (Array.isArray(data.errors)) return data.errors;
    return Object.values(data.errors ?? {}).flat() as string[];
}

// Like readJson, but for forms: gives null instead of crashing,
// so the form can show WAKING_UP instead of an error page
async function readFormJson(res: Response) {
    try {
        return await readJson(res);
    } catch {
        return null;
    }
}

// ---------- REGISTER ----------

export async function register(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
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
        // Render's free plan sleeps, so the first try can fail
        return { errors: ["Could not reach the server. Try again."] };
    }

    const data = await readFormJson(res);
    if (!data) return { errors: [WAKING_UP] };
    if (!res.ok) return { errors: getErrors(data) };

    // Log the user in right away
    await saveToken(data.token, data.expiresAt);
    redirect("/home");
}

// ---------- LOGIN ----------

export async function login(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const body = {
        userNameOrEmail: formData.get("userNameOrEmail"),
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

    const data = await readFormJson(res);
    if (!data) return { errors: [WAKING_UP] };
    if (!res.ok) return { errors: getErrors(data) };

    await saveToken(data.token, data.expiresAt);
    redirect("/home"); // Has to be outside try/catch, or it gets caught as an error
}

// ---------- LOGOUT ----------

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("token");
    redirect("/login");
}

// ---------- PATTERNS ----------

// New and Edit send the same fields, so they share this
function patternBody(formData: FormData) {
    // One textarea instead of a field per row – most patterns
    // are copied from a PDF or a blog, so pasting is much faster
    const rowsText = String(formData.get("rows") ?? "");

    return {
        title: formData.get("title"),
        craft: formData.get("craft"),
        category: formData.get("category"),
        yarn: formData.get("yarn") || null,
        hookSize: formData.get("hookSize") || null,
        description: formData.get("description") || null,
        sourceUrl: formData.get("sourceUrl") || null,
        rows: rowsText
            .split("\n")
            .map((r) => r.trim())
            .filter((r) => r !== ""), // Blank lines sneak in when you paste
    };
}

export async function createPattern(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    // No try/catch on purpose – apiFetch redirects to login
    // if the token has expired, and a catch would swallow that
    const res = await apiFetch("/api/patterns", {
        method: "POST",
        body: patternBody(formData),
    });

    const data = await readFormJson(res);
    if (!data) return { errors: [WAKING_UP] };
    if (!res.ok) return { errors: getErrors(data) };

    revalidatePath("/patterns");
    redirect(`/patterns/${data.id}`);
}

// id comes first because the edit page "binds" it: updatePattern.bind(null, id)
export async function updatePattern(
    id: number,
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const res = await apiFetch(`/api/patterns/${id}`, {
        method: "PUT",
        body: patternBody(formData),
    });

    // 204 has no body, so only read JSON when something went wrong
    if (!res.ok) {
        const data = await readFormJson(res);
        return { errors: data ? getErrors(data) : [WAKING_UP] };
    }

    revalidatePath("/patterns");
    revalidatePath(`/patterns/${id}`);
    redirect(`/patterns/${id}`);
}

// The button "binds" the id: deletePattern.bind(null, id)
export async function deletePattern(id: number) {
    const res = await apiFetch(`/api/patterns/${id}`, { method: "DELETE" });

    if (!res.ok && res.status !== 404) {
        throw new Error("Could not delete the pattern. Try again.");
    }

    revalidatePath("/patterns");
    redirect("/patterns");
}

// ---------- PROJECTS ----------

// The button "binds" the pattern id: startProject.bind(null, pattern.id)
export async function startProject(patternId: number) {
    const res = await apiFetch("/api/projects", {
        method: "POST",
        body: { patternId },
    });

    if (!res.ok) {
        throw new Error("Could not start the project. Try again.");
    }

    // Not a form, so if this crashes the error page shows up
    const data = await readJson(res);
    redirect(`/projects/${data.id}`); // Straight to the row tracker
}

// The checkbox "binds" both ids: toggleRow.bind(null, projectId, rowProgressId)
export async function toggleRow(
    projectId: number,
    rowProgressId: number,
    isDone: boolean
) {
    const res = await apiFetch(`/api/projects/${projectId}/rows/${rowProgressId}`, {
        method: "PATCH",
        body: { isDone },
    });

    if (!res.ok) {
        throw new Error(`Could not save the row (${res.status}). Try again.`);
    }

    // Fetch the project again so "12 of 40" and the progress bar update
    revalidatePath(`/projects/${projectId}`);
}

// The button "binds" the id: deleteProject.bind(null, id)
export async function deleteProject(id: number) {
    const res = await apiFetch(`/api/projects/${id}`, { method: "DELETE" });

    if (!res.ok && res.status !== 404) {
        throw new Error(`Could not delete the project (${res.status}). Try again.`);
    }

    revalidatePath("/projects");
    revalidatePath("/home");
    redirect("/projects");
}

// ---------- COMPANION ----------

export type CompanionState = { saved: boolean };

// Saves which character greets you on Home. Kept for a year in this browser
export async function chooseCompanion(
    _prev: CompanionState,
    formData: FormData
): Promise<CompanionState> {
    const id = String(formData.get("companion") ?? "");

    // Only ids from the list, so nothing strange ends up in the cookie
    if (!companions.some((c) => c.id === id)) return { saved: false };

    const store = await cookies();
    store.set("companion", id, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });

    revalidatePath("/home");
    revalidatePath("/profile");

    return { saved: true };
}
