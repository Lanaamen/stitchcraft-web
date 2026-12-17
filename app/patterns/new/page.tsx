import PatternForm from "../../ui/pattern-form";
import { createPattern } from "../../lib/actions";

export default function NewPatternPage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-4">
      <h1 className="mb-4 text-2xl font-bold">New pattern</h1>
      <PatternForm action={createPattern} submitLabel="Save pattern" cancelHref="/patterns" />
    </main>
  );
}
