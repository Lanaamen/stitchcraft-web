"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "../lib/actions";

type PatternValues = {
  title: string;
  craft: string;
  yarn: string;
  hookSize: string;
  description: string;
  sourceUrl: string;
  rows: string;
};

type Props = {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  initial?: PatternValues; // Empty when creating, filled in when editing
  submitLabel: string;
  cancelHref: string;
};

const initialState: FormState = { errors: [] };

export default function PatternForm({ action, initial, submitLabel, cancelHref }: Props) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="title" className="block">Title</label>
        <input id="title" name="title" required maxLength={200}
          defaultValue={initial?.title}
          className="w-full rounded border px-2 py-1" />
      </div>

      <div>
        <label htmlFor="craft" className="block">Type</label>
        <select id="craft" name="craft" defaultValue={initial?.craft ?? "Crochet"}
          className="w-full rounded border px-2 py-1">
          <option value="Crochet">Crochet</option>
          <option value="Knit">Knit</option>
        </select>
      </div>

      <div>
        <label htmlFor="yarn" className="block">Yarn (optional)</label>
        <input id="yarn" name="yarn" defaultValue={initial?.yarn}
          className="w-full rounded border px-2 py-1" />
      </div>

      <div>
        <label htmlFor="hookSize" className="block">Hook / needle size (optional)</label>
        <input id="hookSize" name="hookSize" placeholder="e.g. 4 mm"
          defaultValue={initial?.hookSize}
          className="w-full rounded border px-2 py-1" />
      </div>

      <div>
        <label htmlFor="description" className="block">Description (optional)</label>
        <textarea id="description" name="description" rows={3}
          defaultValue={initial?.description}
          className="w-full rounded border px-2 py-1" />
      </div>

      <div>
        <label htmlFor="sourceUrl" className="block">Link to the original pattern (optional)</label>
        {/* type="url" gives the right keyboard on phones and checks the format */}
        <input id="sourceUrl" name="sourceUrl" type="url"
          placeholder="https://..."
          defaultValue={initial?.sourceUrl}
          className="w-full rounded border px-2 py-1" />
      </div>

      <div>
        <label htmlFor="rows" className="block">Rows</label>
        <div id="rows-help" className="space-y-1 text-sm opacity-70">
          <p>Write one row per line.</p>
          <p>
            Start a line with <code>#</code> to make a section, like{" "}
            <code># Sleeves</code>
          </p>
          <p>Row numbers start over in each section.</p>
          <p>
            Making a section more than once? Add <code>x2</code> at the end, like{" "}
            <code># Sleeves x2</code>.
          </p>
        </div>
        <textarea id="rows" name="rows" rows={12} required
          aria-describedby="rows-help"
          defaultValue={initial?.rows}
          placeholder={"# Head\nMagic ring, 6 sc (6)\n2 sc in each st (12)\n# Arms\nMagic ring, 4 sc (4)\nSc around (4)"}
          className="mt-1 w-full rounded border px-2 py-1" />
      </div>

      {state.errors.length > 0 && (
        <ul role="alert" className="text-red-600">
          {state.errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}

      <div className="flex gap-4">
        <button type="submit" disabled={pending}
          className="rounded border px-4 py-2 disabled:opacity-50">
          {pending ? "Saving..." : submitLabel}
        </button>
        <Link href={cancelHref} className="rounded border px-4 py-2">Cancel</Link>
      </div>
    </form>
  );
}
