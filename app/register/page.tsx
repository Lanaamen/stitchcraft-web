"use client"; // The page runs in the browser (needed for useActionState)

import { useActionState } from "react";
import Link from "next/link";
import { register, type FormState } from "../lib/actions";

// No errors when the page first loads
const initialState: FormState = { errors: [] };

export default function RegisterPage() {
  // state = errors from the server, formAction = sends the form, pending = true while sending
  const [state, formAction, pending] = useActionState(register, initialState);

  return (
    // The whole page: centers the box horizontally and vertically
    // min-h-screen = at least as tall as the screen, p-4 = space at the edges on small screens
    <main className="flex min-h-screen items-center justify-center p-4">

      {/* The box around the form */}
      {/* max-w-sm = max width, border = border line, rounded = round corners, p-6 = padding inside */}
      <div className="w-full max-w-sm rounded border p-6">

        {/* Heading. mb-4 = space below, text-xl = size, font-bold = bold */}
        <h1 className="mb-4 text-xl font-bold">Create account</h1>

        {/* The form. space-y-4 = space between each field */}
        <form action={formAction} className="space-y-4">

          {/* Username */}
          <div>
            {/* block = the label gets its own line above the field */}
            <label htmlFor="userName" className="block">Username</label>
            {/* name="userName" is what actions.ts reads with formData.get */}
            {/* w-full = full width, border = visible field, px-2 py-1 = space inside the field */}
            <input id="userName" name="userName" required
              className="w-full rounded border px-2 py-1" />
          </div>

          {/* Email. type="email" = the browser checks that it looks like an email */}
          <div>
            <label htmlFor="email" className="block">Email</label>
            <input id="email" name="email" type="email" required
              className="w-full rounded border px-2 py-1" />
          </div>

          {/* Password. type="password" = hides what you type */}
          <div>
            <label htmlFor="password" className="block">Password</label>
            <input id="password" name="password" type="password" required
              className="w-full rounded border px-2 py-1" />
          </div>

          {/* Errors from the API, shown only if there are any. text-red-600 = red text */}
          {/* role="alert" = screen readers read the errors out loud */}
          {state.errors.length > 0 && (
            <ul role="alert" className="text-red-600">
              {state.errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}

          {/* Submit button. disabled while sending, so you can't click twice */}
          <button type="submit" disabled={pending}
            className="w-full rounded border px-2 py-1">
            {/* Shows different text while sending */}
            {pending ? "Creating account..." : "Sign up"}
          </button>
        </form>

        {/* Link to the login page. mt-4 = space above, text-sm = smaller text */}
        <p className="mt-4 text-sm">
          Already have an account? <Link href="/login" className="underline">Log in</Link>
        </p>
      </div>
    </main>
  );
}
