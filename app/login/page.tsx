"use client"; // The page runs in the browser (needed for useActionState)

import { useActionState } from "react";
import Link from "next/link";
import { login, type FormState } from "../lib/actions";

// No errors when the page first loads
const initialState: FormState = { errors: [] };

export default function LoginPage() {
  // state = errors from the server, formAction = sends the form, pending = true while sending
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    // The whole page: centers the box horizontally and vertically
    <main className="flex min-h-screen items-center justify-center p-4">

      {/* The box around the form. max-w-sm = max width, border = border line, p-6 = padding */}
      <div className="w-full max-w-sm rounded border p-6">

        {/* Heading. mb-4 = space below, text-xl = size, font-bold = bold */}
        <h1 className="mb-4 text-xl font-bold">Log in</h1>

        {/* The form. space-y-4 = space between each field */}
        <form action={formAction} className="space-y-4">

          {/* Email */}
          <div>
            {/* block = the label gets its own line */}
            <label htmlFor="email" className="block">Email</label>
            {/* w-full = full width, border = visible field, px-2 py-1 = space inside */}
            <input id="email" name="email" type="email" required
              className="w-full rounded border px-2 py-1" />
          </div>

          {/* Password. type="password" hides what you type */}
          <div>
            <label htmlFor="password" className="block">Password</label>
            <input id="password" name="password" type="password" required
              className="w-full rounded border px-2 py-1" />
          </div>

          {/* Errors, e.g. "Wrong email or password". text-red-600 = red text */}
          {state.errors.length > 0 && (
            <ul role="alert" className="text-red-600">
              {state.errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}

          {/* Submit button. disabled while sending, so you can't click twice */}
          <button type="submit" disabled={pending}
            className="w-full rounded border px-2 py-1">
            {pending ? "Logging in..." : "Log in"}
          </button>
        </form>

        {/* Link to the register page. mt-4 = space above, text-sm = smaller text */}
        <p className="mt-4 text-sm">
          No account yet? <Link href="/register" className="underline">Sign up</Link>
        </p>
      </div>
    </main>
  );
}
