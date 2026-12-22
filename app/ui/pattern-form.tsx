"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "../lib/actions";
import { categories } from "../lib/categories";
import Image from "next/image";

type PatternValues = {
  title: string;
  craft: string;
  category: string;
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
  rowsLocked?: boolean; // true = a project uses this pattern, rows can't change
};

const initialState: FormState = { errors: [] };

export default function PatternForm({ action, initial, submitLabel, cancelHref, rowsLocked }: Props) {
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

      {/* ---------- CATEGORY ---------- */}
      {/* Real radio buttons, hidden but still there, so keyboard and screen readers work.
    The picture and the text are the label you click */}
      <fieldset>
        <legend className="mb-1">Category (required)</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {categories.map((c, i) => (
            <label
              key={c.value}
              className="flex cursor-pointer items-center gap-3 rounded border border-[#6b4c9a]/30 bg-white p-2 hover:bg-[#6b4c9a]/5 has-[:checked]:border-[#6b4c9a] has-[:checked]:bg-[#6b4c9a]/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#6b4c9a]"
            >
              <input
                type="radio"
                name="category"
                value={c.value}
                defaultChecked={initial?.category === c.value}
                // required on one radio makes the whole group required
                required={i === 0}
                className="sr-only"
              />
              <Image src={c.icon} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
              <span>
                <span className="block font-medium">{c.label}</span>
                <span className="block text-xs opacity-70">{c.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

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

      {rowsLocked ? (
        <>
          {/* ---------- ROWS LOCKED ---------- */}
          {/* Sends the same rows back, so the API sees nothing changed */}
          <textarea name="rows" defaultValue={initial?.rows ?? ""} hidden readOnly />
          <p className="rounded border border-purple-200 bg-purple-50 p-3 text-sm">
            The rows are locked because you&apos;ve started a project with this pattern.
            You can still change the title and the other info.
          </p>
        </>
      ) : (
        <>
          {/* ---------- ROWS ---------- */}
          <label htmlFor="rows" className="block">Rows</label>

          <div id="rows-help" className="space-y-2 text-sm">
            <ul className="list-disc space-y-1 pl-5 opacity-80">
              <li><strong>One line = one row.</strong> They&apos;re numbered for you.</li>
              <li>
                <strong>Same row many times?</strong> Write the numbers:{" "}
                <code>Rows 4-46: sc around</code>
              </li>
              <li>
                <strong>Sections:</strong> Start a line with <code>#</code>, like{" "}
                <code># Head</code>. Add <code>x2</code> to make it twice:{" "}
                <code># Arms x2</code>
              </li>
            </ul>

            {/* Opens on click, so the form stays short – works with keyboard too */}
            <details className="rounded border border-purple-200 bg-purple-50 p-3">
              <summary className="cursor-pointer font-medium">Show an example</summary>

              <div className="mt-3 space-y-1 font-mono text-sm">
                <p><span className="font-bold text-[#6b4c9a]"># Head</span>
                  <span className="ml-2 font-sans opacity-70"><span aria-hidden="true">← </span>a section</span></p>
                <p>Magic ring, 6 sc (6)</p>
                <p>2 sc in each (12)</p>
                <p><span className="font-bold text-[#6b4c9a]">Rows 3-8:</span> sc around (12)
                  <span className="ml-2 font-sans opacity-70"><span aria-hidden="true">← </span>6 rows to tick</span></p>
                <p><span className="font-bold text-[#6b4c9a]"># Arms x2</span>
                  <span className="ml-2 font-sans opacity-70"><span aria-hidden="true">← </span>made twice</span></p>
                <p>Magic ring, 4 sc (4)</p>
              </div>

              <div className="mt-4 text-sm">
                <p className="font-medium">Pasting from a blog or website?</p>
                <p className="opacity-80">
                  The <strong>first</strong> number after Row/Round is the row number, that number is
                  removed. Everything after it stays.
                </p>

                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                  <dt className="opacity-70">You paste:</dt>
                  <dd>
                    <code>
                      <del className="opacity-60">
                        Round 2:<span className="sr-only"> (removed)</span>
                      </del>{" "}
                      <strong>2</strong> dc in each
                    </code>
                  </dd>
                  <dt className="opacity-70">Saved as:</dt>
                  <dd><code><strong>2</strong> dc in each</code></dd>
                </dl>

                {/* The tricky case: without a colon, the app can't tell what the 2 means */}
                <p className="mt-3 rounded border border-amber-300 bg-amber-50 p-2">
                  <strong>Tip:</strong> keep the colon. <code>Round 2 dc around</code> is read as
                  row 2, &quot;dc around&quot;. If you mean <em>2 dc</em>, write{" "}
                  <code>Round 2: 2 dc around</code>.
                </p>
              </div>
            </details>
          </div>

          <textarea id="rows" name="rows" rows={12} required
            aria-describedby="rows-help"
            defaultValue={initial?.rows}
            placeholder={"# Head\nMagic ring, 6 sc (6)\nRows 2-8: sc around (6)"}
            className="mt-1 w-full rounded border px-2 py-1" />
        </>
      )}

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
