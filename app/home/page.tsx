import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "../lib/api";
import { getUserName } from "../lib/session";

// ---------- GREETING ----------

async function Greeting() {
  const name = await getUserName();
  return (
    <h1 className="text-3xl font-bold">
      Welcome back{name ? `, ${name}` : ""}! ✨
    </h1>
  );
}

// ---------- PATTERN COUNT ----------

async function PatternCount() {
  const res = await apiFetch("/api/patterns");
  const patterns: unknown[] = await res.json();

  return (
    <p className="text-sm opacity-60">
      {patterns.length === 0
        ? "No patterns yet"
        : `${patterns.length} pattern${patterns.length === 1 ? "" : "s"} saved`}
    </p>
  );
}

// ---------- PAGE ----------

// Temporary home page, "Continue where you left off" and
// the projects card get filled in once projects are done
export default function HomePage() {
  return (
    <main className="mx-auto max-w-xl space-y-6 p-4">
      <Suspense fallback={<h1 className="text-3xl font-bold">Welcome back! ✨</h1>}>
        <Greeting />
      </Suspense>

      {/* TODO: Continue where you left off, latest project, "Row 12 of 40" */}
      <section className="rounded border border-dashed p-4">
        <h2 className="font-semibold">Continue where you left off</h2>
        <p className="text-sm opacity-60">Your latest project will show up here.</p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/patterns" className="block rounded border p-4 hover:bg-purple-50">
          <h2 className="font-semibold">My patterns</h2>
          <Suspense fallback={<p className="text-sm opacity-60">Loading...</p>}>
            <PatternCount />
          </Suspense>
        </Link>

        <Link href="/patterns/new" className="block rounded border p-4 hover:bg-purple-50">
          <h2 className="font-semibold">New pattern</h2>
          <p className="text-sm opacity-60">Add one to your grimoire</p>
        </Link>

        {/* TODO: link to /projects when the projects list exists */}
        <div className="rounded border border-dashed p-4">
          <h2 className="font-semibold">My projects</h2>
          <p className="text-sm opacity-60">Coming soon</p>
        </div>
      </div>
    </main>
  );
}
