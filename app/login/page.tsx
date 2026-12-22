"use client";

import { useActionState } from "react";
import Link from "next/link";
import Image from "next/image";
import { login, type FormState } from "../lib/actions";

const initialState: FormState = { errors: [] };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <main className="flex min-h-screen items-center justify-center bg-purple-50 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-purple-200 bg-white p-6 shadow-sm">

        <div className="mb-2 flex justify-center">
          <Image
            src="/images/grimoire-colored.png"
            alt="A grimooire with a hexagon on the cover"
            width={90}
            height={120}
            loading="eager"
          />
        </div>

        <h1 className="text-center text-2xl font-bold text-[#000000]">Welcome back</h1>
        <p className="mb-6 text-center text-sm opacity-70">Log in to continue.</p>

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="userNameOrEmail" className="block text-sm font-medium">Email or Username</label>
            <input id="userNameOrEmail" name="userNameOrEmail" type="text" required autoComplete="email"
              className="mt-1 w-full rounded-lg border border-purple-200 px-3 py-2 focus:outline-2 focus:outline-[#6b4c9a]" />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">Password</label>
            <input id="password" name="password" type="password" required autoComplete="current-password"
              className="mt-1 w-full rounded-lg border border-purple-200 px-3 py-2 focus:outline-2 focus:outline-[#6b4c9a]" />
          </div>

          {state.errors.length > 0 && (
            <ul role="alert" className="text-sm text-red-700">
              {state.errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}

          <button type="submit" disabled={pending}
            className="w-full cursor-pointer rounded-lg bg-[#6b4c9a] px-3 py-2.5 font-semibold text-white hover:bg-[#5a3f85] disabled:opacity-50">
            {pending ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          No account yet?{" "}
          <Link href="/register" className="font-medium text-[#6b4c9a] underline">Sign up</Link>
        </p>
      </div>
    </main>
  );
}
