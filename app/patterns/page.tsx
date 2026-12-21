import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "../lib/api";
import Image from "next/image";
import LoadingText from "../ui/loading-text";
import EmptyState from "../ui/empty-state";

type Pattern = { id: number; title: string; craft: string; yarn: string | null };

// Needs the login cookie, which only exists when someone visits,
// so it waits inside <Suspense> while the rest of the page shows right away
async function PatternList() {
  const res = await apiFetch("/api/patterns");
  const patterns: Pattern[] = await res.json();

  // ---------- NO PATTERNS ----------
  // Only the big button in the middle, so there aren't two "add" buttons
  if (patterns.length === 0) {
    return (
      <>
        <h1 className="text-2xl font-bold">My patterns</h1>
        <EmptyState
          image="/images/grimoire-colored.png"
          title="Your grimoire is empty"
          text="Add your first pattern to get started."
          buttonText="Add a pattern"
          buttonHref="/patterns/new"
        />
      </>
    );
  }

  // ---------- HAS PATTERNS ----------
  // Small button up top, then the list
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My patterns</h1>
        <Link href="/patterns/new" className="rounded border px-4 py-2">
          New pattern
        </Link>
      </div>

      <ul className="mt-4 space-y-2">
        {patterns.map((p) => (
          <li key={p.id}>
            <Link
              href={`/patterns/${p.id}`}
              className="flex items-center gap-4 rounded border p-3 hover:bg-purple-50"
            >
              <Image src="/images/yarn-colored.png" alt="" width={48} height={42} />
              <div>
                <p className="font-semibold">{p.title}</p>
                <p className="text-sm opacity-60">
                  {p.craft}{p.yarn && ` · ${p.yarn}`}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function PatternsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-4">
      {/* While loading, the heading shows with the brewing text under it */}
      <Suspense
        fallback={
          <>
            <h1 className="text-2xl font-bold">My patterns</h1>
            <LoadingText />
          </>
        }
      >
        <PatternList />
      </Suspense>
    </main>
  );
}
