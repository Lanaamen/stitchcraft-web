"use client"; // Needed for useActionState

import { useActionState } from "react";
import Link from "next/link";
import { createPattern, type FormState } from "../../lib/actions";

const initialState: FormState = { errors: [] };

export default function NewPatternPage() {
  const [state, formAction, pending] = useActionState(createPattern, initialState);

  return (
    <main className="mx-auto max-w-xl p-4">
      <h1 className="mb-4 text-2xl font-bold">New pattern</h1>

      <form action={formAction} className="space-y-4">

        {/* Title */}
        <div>
          <label htmlFor="title" className="block">Title</label>
          <input id="title" name="title" required maxLength={200}
            className="w-full rounded border px-2 py-1" />
        </div>

        {/* Crochet or knit. value must match the enum in the API */}
        <div>
          <label htmlFor="craft" className="block">Type</label>
          <select id="craft" name="craft" className="w-full rounded border px-2 py-1">
            <option value="Crochet">Crochet</option>
            <option value="Knit">Knit</option>
          </select>
        </div>

        {/* Yarn (optional) */}
        <div>
          <label htmlFor="yarn" className="block">Yarn (optional)</label>
          <input id="yarn" name="yarn"
            className="w-full rounded border px-2 py-1" />
        </div>

        {/* Hook or needle size (optional) */}
        <div>
          <label htmlFor="hookSize" className="block">Hook / needle size (optional)</label>
          <input id="hookSize" name="hookSize" placeholder="e.g. 4 mm"
            className="w-full rounded border px-2 py-1" />
        </div>

        {/* Description (optional) */}
        <div>
          <label htmlFor="description" className="block">Description (optional)</label>
          <textarea id="description" name="description" rows={3}
            className="w-full rounded border px-2 py-1" />
        </div>

        {/* Rows: one per line. aria-describedby connects the help text to the field */}
        <div>
          <label htmlFor="rows" className="block">Rows</label>
          <p id="rows-help" className="text-sm opacity-60">Write one row per line.</p>
          <textarea id="rows" name="rows" rows={10} required
            aria-describedby="rows-help"
            placeholder={"Magic ring, 6 sc (6)\n2 sc in each st (12)\n*1 sc, inc* x6 (18)"}
            className="w-full rounded border px-2 py-1" />
        </div>

        {/* Errors from the API, as text */}
        {state.errors.length > 0 && (
          <ul role="alert" className="text-red-600">
            {state.errors.map((e) => <li key={e}>{e}</li>)}
          </ul>
        )}

        <div className="flex gap-4">
          <button type="submit" disabled={pending}
            className="rounded border px-4 py-2 disabled:opacity-50">
            {pending ? "Saving..." : "Save pattern"}
          </button>
          <Link href="/patterns" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </main>
  );
}
