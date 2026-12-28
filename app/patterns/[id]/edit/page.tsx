import { Suspense } from "react";
import { notFound } from "next/navigation";
import { apiFetch, readJson } from "../../../lib/api";
import { updatePattern } from "../../../lib/actions";
import PatternForm from "../../../ui/pattern-form";

type Props = { params: Promise<{ id: string }> };

type PatternDetail = {
  id: number;
  title: string;
  craft: string;
  category: string;
  yarn: string | null;
  hookSize: string | null;
  description: string | null;
  sourceUrl: string | null;
  hasProjects: boolean; // True if a project uses this pattern
  rows: { id: number; rowNumber: number; instruction: string }[];
};

// Fetches the pattern so the form starts filled in
async function EditForm({ params }: Props) {
  const { id } = await params;

  const res = await apiFetch(`/api/patterns/${id}`);
  if (res.status === 404) notFound();

  const pattern: PatternDetail = await readJson(res);

  // .bind locks in the id, so the form only has to send the fields
  const action = updatePattern.bind(null, pattern.id);

  return (
    <PatternForm
      action={action}
      submitLabel="Save changes"
      cancelHref={`/patterns/${pattern.id}`}
      rowsLocked={pattern.hasProjects} // Hides the rows field if a project exists
      initial={{
        title: pattern.title,
        craft: pattern.craft,
        category: pattern.category,
        yarn: pattern.yarn ?? "",
        hookSize: pattern.hookSize ?? "",
        description: pattern.description ?? "",
        sourceUrl: pattern.sourceUrl ?? "",
        rows: pattern.rows.map((r) => r.instruction).join("\n"), // Back to one per line
      }}
    />
  );
}

export default function EditPatternPage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-3xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Edit pattern</h1>
      <Suspense fallback={<p>Loading pattern...</p>}>
        <EditForm params={params} />
      </Suspense>
    </main>
  );
}
