import { Suspense } from "react";
import Link from "next/link";
import Form from "next/form";
import Image from "next/image";
import { apiFetch } from "../lib/api";
import { categories, categoryLabel } from "../lib/categories";
import LoadingText from "../ui/loading-text";
import EmptyState from "../ui/empty-state";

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
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My patterns</h1>
        <Link href="/patterns/new" className="rounded border px-4 py-2">
          New pattern
        </Link>
      </div>

      {/* ---------- SEARCH FORM ---------- */}
      {/* A GET form puts the choices in the address, no JavaScript needed */}
      <Form action="/patterns" role="search" className="mt-4 space-y-3">
        <div>
          <label htmlFor="search" className="block text-sm">Search patterns</label>
          <input
            id="search"
            name="search"
            type="search"
            defaultValue={search}
            placeholder="Title or yarn"
            className="w-full rounded border px-2 py-1"
          />
        </div>

        {/* Three dropdowns side by side on bigger screens, stacked on phones */}
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
          <div>
            <label htmlFor="craft" className="block text-sm">Type</label>
            <select id="craft" name="craft" defaultValue={craft} className="w-full rounded border px-2 py-1">
              <option value="all">All</option>
              <option value="Crochet">Crochet</option>
              <option value="Knit">Knit</option>
            </select>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm">Category</label>
            <select id="category" name="category" defaultValue={category} className="w-full rounded border px-2 py-1">
              <option value="all">All</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="block text-sm">Sort by</label>
            <select id="sort" name="sort" defaultValue={sort} className="w-full rounded border px-2 py-1">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="az">Title A–Z</option>
              <option value="za">Title Z–A</option>
              <option value="category">Category</option>
            </select>
          </div>

          <button
            type="submit"
            className="cursor-pointer rounded bg-[#6b4c9a] px-4 py-1.5 text-white hover:bg-[#5a3f85]"
          >
            Search
          </button>
        </div>
      </Form>

      {/* ---------- RESULT ---------- */}
      {isFiltered && (
        <p className="mt-3 text-sm opacity-70">
          Showing {shown.length} of {patterns.length} patterns.{" "}
          <Link href="/patterns" className="underline">Clear search</Link>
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
                className="flex items-center gap-4 rounded border p-3 hover:bg-purple-50"
              >
                <Image src="/images/yarn-colored.png" alt="" width={48} height={42} />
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
