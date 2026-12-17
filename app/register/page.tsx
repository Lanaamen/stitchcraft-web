"use client";

import { useActionState } from "react";
import Link from "next/link";
import Image from "next/image";
import { register, type FormState } from "../lib/actions";

const initialState: FormState = { errors: [] };

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(register, initialState);

  return (
    <main className="flex min-h-screen items-center justify-center bg-purple-50 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-purple-200 bg-white p-6 shadow-sm">

        <div className="mb-2 flex justify-center">
          <Image
            src="/images/witch-colored.png"
            alt="A smiling witch with a purple hat and brown hair"
            width={110}
            height={114}
            loading="eager"
          />
        </div>

        <h1 className="text-center text-2xl font-bold text-[#000000]">Join the coven</h1>
        <p className="mb-6 text-center text-sm opacity-70">Create an account and start your own grimoire.</p>

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="userName" className="block text-sm font-medium">Username</label>
            <input id="userName" name="userName" required autoComplete="username"
              className="mt-1 w-full rounded-lg border border-purple-200 px-3 py-2 focus:outline-2 focus:outline-[#6b4c9a]" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email"
              className="mt-1 w-full rounded-lg border border-purple-200 px-3 py-2 focus:outline-2 focus:outline-[#6b4c9a]" />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">Password</label>
            {/* Tell people the rules before they hit an error */}
            <p id="password-help" className="text-xs opacity-70">
              At least 6 characters, with a capital letter, a small letter and a number.
            </p>
            <input id="password" name="password" type="password" required autoComplete="new-password"
              aria-describedby="password-help"
              className="mt-1 w-full rounded-lg border border-purple-200 px-3 py-2 focus:outline-2 focus:outline-[#6b4c9a]" />
          </div>

          {state.errors.length > 0 && (
            <ul role="alert" className="text-sm text-red-700">
              {state.errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}

          <button type="submit" disabled={pending}
            className="w-full cursor-pointer rounded-lg bg-[#6b4c9a] px-3 py-2.5 font-semibold text-white hover:bg-[#5a3f85] disabled:opacity-50">
            {pending ? "Binding your grimoire..." : "Sign up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#6b4c9a] underline">Log in</Link>
        </p>
      </div>
    </main>
  );
}
