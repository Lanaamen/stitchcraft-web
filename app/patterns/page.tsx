import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "../lib/api";
import Image from "next/image";
import LoadingText from "../ui/loading-text";

type Pattern = { id: number; title: string; craft: string; yarn: string | null };
// Needs the login cookie, which only exists when someone visits,
// so it waits inside <Suspense> while the rest of the page shows right away
async function PatternList() {
  const res = await apiFetch("/api/patterns");
  const patterns: Pattern[] = await res.json();

  if (patterns.length === 0) {
    return <p className="mt-4">
      Your grimoire is empty
      <b>
        Add your first pattern.</b></p>;
  }

  return (
    <ul className="mt-4 space-y-2">
      {patterns.map((p) => (
        <li key={p.id}>
          <Link
            href={`/patterns/${p.id}`}
            className="flex items-center gap-4 rounded border p-3 hover:bg-purple-50"
          >
            <Image src="/images/yarn-colored.png" alt="A pink yarn ball" width={48} height={42} />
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
  );
}

export default function PatternsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My patterns</h1>
        <Link href="/patterns/new" className="rounded border px-4 py-2">
          New pattern
        </Link>
      </div>

      <Suspense fallback={<LoadingText />}>
        <PatternList />
      </Suspense>
    </main>
  );
}
