import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { apiFetch } from "../lib/api";
import { categoryLabel, categoryIcon } from "../lib/categories";
import LoadingText from "../ui/loading-text";
import EmptyState from "../ui/empty-state";
import PatternSearch from "../ui/pattern-search";

type Pattern = {
  id: number;
  title: string;
  craft: string;
  category: string;
  yarn: string | null;
};

// What's in the address, e.g. /patterns?search=bear&craft=Knit&category=Toys&sort=az
type Filters = { search?: string; craft?: string; category?: string; sort?: string };

type Props = { searchParams: Promise<Filters> };

// Needs the login cookie and the address, which only exist when someone visits,
// so it waits inside <Suspense> while the rest of the page shows right away
async function PatternList({ searchParams }: Props) {
  const {
    search = "",
    craft = "all",
    category = "all",
    sort = "newest",
  } = await searchParams;

  const res = await apiFetch("/api/patterns");
  const patterns: Pattern[] = await res.json();

  // ---------- NO PATTERNS AT ALL ----------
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

  // ---------- FILTER ----------
  // Same result for "Bear", "bear" and "BEAR"
  const term = search.trim().toLowerCase();

  const shown = patterns.filter((p) => {
    const rightType = craft === "all" || p.craft === craft;
    const rightCategory = category === "all" || p.category === category;
    const matches =
      term === "" ||
      p.title.toLowerCase().includes(term) ||
      (p.yarn ?? "").toLowerCase().includes(term);
    return rightType && rightCategory && matches;
  });

  // ---------- SORT ----------
  // A higher id means it was added later, so id works as "date added"
  shown.sort((a, b) => {
    if (sort === "az") return a.title.localeCompare(b.title, "sv");
    if (sort === "za") return b.title.localeCompare(a.title, "sv");
    if (sort === "oldest") return a.id - b.id;
    if (sort === "category") {
      // Category first, then title inside each category
      return (
        categoryLabel(a.category).localeCompare(categoryLabel(b.category), "sv") ||
        a.title.localeCompare(b.title, "sv")
      );
    }
    return b.id - a.id; // newest first
  });

  const isFiltered = term !== "" || craft !== "all" || category !== "all";

  return (
    <>
      {/* Heading, search button and New pattern on one row, the search box opens under */}
      <PatternSearch search={search} craft={craft} category={category} sort={sort} />

      {/* ---------- RESULT ---------- */}
      {isFiltered && (
        <p className="mt-3 text-sm opacity-70">
          Showing {shown.length} of {patterns.length} patterns.
        </p>
      )}

      {shown.length === 0 ? (
        // Has patterns, but none match
        <p className="mt-6 text-center">No patterns match your search.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {shown.map((p) => (
            <li key={p.id}>
              <Link
                href={`/patterns/${p.id}`}
                className="flex items-center gap-4 rounded border bg-white p-3 hover:bg-[#6b4c9a]/10"
              >
                <Image src={categoryIcon(p.category)} alt="" width={48} height={42} />
                <div>
                  <p className="font-semibold">{p.title}</p>
                  {/* e.g. "Crochet · Toys · Cotton 8/4" */}
                  <p className="text-sm opacity-60">
                    {p.craft} · {categoryLabel(p.category)}{p.yarn && ` · ${p.yarn}`}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function PatternsPage({ searchParams }: Props) {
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
        <PatternList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
