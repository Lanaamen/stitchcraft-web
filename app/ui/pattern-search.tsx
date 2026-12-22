"use client"; // Needs useState to open and close the search box

import { useState } from "react";
import Link from "next/link";
import Form from "next/form";
import { Search } from "lucide-react";
import { categories } from "../lib/categories";

type Props = {
  search: string;
  craft: string;
  category: string;
  sort: string;
};

// White fields with a soft purple edge, used for every field in the box
const fieldClass = "w-full rounded border border-[#6b4c9a]/30 bg-white px-2 py-1";

export default function PatternSearch({ search, craft, category, sort }: Props) {
  // Starts open if you've already searched, so you see what's chosen
  const hasChoices = search !== "" || craft !== "all" || category !== "all" || sort !== "newest";
  const [open, setOpen] = useState(hasChoices);

  return (
    <>
      {/* ---------- TOP ROW ---------- */}
      {/* Phone: heading on its own row, then Search & filter left and New pattern right.
          From sm and up: heading, search button in the middle and New pattern, all on one row */}
      <div className="flex flex-wrap items-center gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-2">
        <h1 className="w-full text-2xl font-bold sm:w-auto">My patterns</h1>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          // Tells screen readers if the box is open, and which box it opens
          aria-expanded={open}
          aria-controls="search-box"
          className="inline-flex cursor-pointer items-center gap-2 rounded border border-[#6b4c9a]/30 bg-white px-4 py-2 text-[#6b4c9a] hover:bg-[#6b4c9a]/10"
        >
          <Search aria-hidden="true" size={16} />
          Search & filter
        </button>

        {/* ml-auto pushes it to the right on phones, justify-self-end does it in the grid */}
        <Link
          href="/patterns/new"
          className="ml-auto rounded bg-[#6b4c9a] px-4 py-2 text-white hover:bg-[#5a3f85] sm:ml-0 sm:justify-self-end"
        >
          New pattern
        </Link>
      </div>

      {/* ---------- SEARCH BOX ---------- */}
      {/* Under the whole row. A GET form puts the choices in the address */}
      {open && (
        <Form
          id="search-box"
          action="/patterns"
          role="search"
          className="mt-4 space-y-3 rounded-lg bg-[#6b4c9a]/10 p-4"
        >
          <div>
            <label htmlFor="search" className="block text-sm">Search patterns</label>
            <input
              id="search"
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Title or yarn"
              className={fieldClass}
            />
          </div>

          {/* Three dropdowns side by side on bigger screens, stacked on phones */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="craft" className="block text-sm">Type</label>
              <select id="craft" name="craft" defaultValue={craft} className={fieldClass}>
                <option value="all">All</option>
                <option value="Crochet">Crochet</option>
                <option value="Knit">Knit</option>
              </select>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm">Category</label>
              <select id="category" name="category" defaultValue={category} className={fieldClass}>
                <option value="all">All</option>
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sort" className="block text-sm">Sort by</label>
              <select id="sort" name="sort" defaultValue={sort} className={fieldClass}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="az">Title A–Z</option>
                <option value="za">Title Z–A</option>
                <option value="category">Category</option>
              </select>
            </div>
          </div>

          {/* Search on the right, Clear next to it when something is chosen */}
          <div className="flex items-center justify-end gap-4">
            {hasChoices && (
              <Link href="/patterns" className="text-sm underline">Clear</Link>
            )}
            <button
              type="submit"
              className="cursor-pointer rounded bg-[#6b4c9a] px-4 py-1.5 text-white hover:bg-[#5a3f85]"
            >
              Search
            </button>
          </div>
        </Form>
      )}
    </>
  );
}
