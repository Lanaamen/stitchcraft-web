import { Suspense } from "react";
import { apiFetch } from "../lib/api";
import { logout } from "../lib/actions";

type Pattern = { id: number; title: string; craft: string };

// The part that fetches data (reads the cookie, so it goes inside Suspense)
async function PatternList() {
  const res = await apiFetch("/api/patterns");
  const patterns: Pattern[] = await res.json();

  if (patterns.length === 0) {
    return <p>Your grimoire is empty! Add your first pattern.</p>;
  }

  return (
    <ul>
      {patterns.map((p) => (
        <li key={p.id}>{p.title} ({p.craft})</li>
      ))}
    </ul>
  );
}

export default function PatternsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold">My patterns</h1>

      {/* Shows "Loading..." while the API answers */}
      <Suspense fallback={<p>Loading...</p>}>
        <PatternList />
      </Suspense>

      <form action={logout}>
        <button type="submit" className="mt-4 rounded border px-2 py-1">
          Log out
        </button>
      </form>
    </main>
  );
}
