import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { apiFetch, readJson } from "../../lib/api";
import ConfirmDeleteButton from "../../ui/confirm-delete-button";
import { deletePattern, startProject } from "../../lib/actions";
import { categoryLabel, categoryIcon } from "../../lib/categories";
import LoadingText from "@/app/ui/loading-text";

type PatternRow = { id: number; rowNumber: number; instruction: string };

type PatternDetail = {
    id: number;
    title: string;
    craft: string;
    category: string;
    yarn: string | null;
    hookSize: string | null;
    description: string | null;
    sourceUrl: string | null;
    rows: PatternRow[];
};

type Props = { params: Promise<{ id: string }> };

// ---------- SECTIONS ----------

type Section = { title: string | null; rows: PatternRow[] };

// Splits the rows into sections at every "# Heading" row.
// Rows before the first heading go in a section without a title.
function toSections(rows: PatternRow[]): Section[] {
    const sections: Section[] = [{ title: null, rows: [] }];
    for (const row of rows) {
        if (row.instruction.trimStart().startsWith("#")) {
            sections.push({ title: row.instruction.replace(/^\s*#+\s*/, ""), rows: [] });
        } else {
            sections[sections.length - 1].rows.push(row);
        }
    }
    return sections.filter((s) => s.title || s.rows.length > 0);
}

// ---------- PATTERN DETAILS ----------

// The id in the address is only known when someone visits,
// so this part waits inside <Suspense> just like the list does
async function PatternDetails({ params }: Props) {
    const { id } = await params;

    const res = await apiFetch(`/api/patterns/${id}`);

    // The API says 404 both when the pattern doesn't exist and when it's
    // someone else's, so nobody can guess their way into other people's patterns
    if (res.status === 404) notFound();

    const pattern: PatternDetail = await readJson(res);

    return (
        <article className="mt-4">
            {/* ---------- TITLE ---------- */}
            {/* My drawing for the category next to the title. alt="" because the category is written below */}
            <div className="flex items-center gap-4">
                <Image
                    src={categoryIcon(pattern.category)}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                />
                <h1 className="text-2xl font-bold">{pattern.title}</h1>
            </div>

            {/* Only show the info that was filled in */}
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 text-sm">
                <dt className="opacity-60">Type</dt>
                <dd>{pattern.craft}</dd>

                <dt className="opacity-60">Category</dt>
                <dd>{categoryLabel(pattern.category)}</dd>

                {pattern.yarn && (
                    <>
                        <dt className="opacity-60">Yarn</dt>
                        <dd>{pattern.yarn}</dd>
                    </>
                )}

                {pattern.hookSize && (
                    <>
                        <dt className="opacity-60">Hook / needles</dt>
                        <dd>{pattern.hookSize}</dd>
                    </>
                )}
            </dl>

            {/* whitespace-pre-line keeps the line breaks from the textarea */}
            {pattern.description && (
                <p className="mt-4 whitespace-pre-line">{pattern.description}</p>
            )}

            {pattern.sourceUrl && (
                <p className="mt-4">
                    <a
                        href={pattern.sourceUrl}
                        target="_blank"            // Opens in a new tab, so Stitchcraft stays open
                        rel="noopener noreferrer"  // The other site can't control this tab
                        className="font-medium text-[#6b4c9a] underline"
                    >
                        See the original pattern
                        {/* Screen readers are told it opens a new tab */}
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </p>
            )}

            <h2 className="mt-6 text-lg font-semibold">
                Rows ({pattern.rows.filter((r) => !r.instruction.trimStart().startsWith("#")).length})
            </h2>

            {/* One <ol> per section, so the numbers start over at 1 by themselves */}
            {toSections(pattern.rows).map((section, i) => (
                <section key={i} className="mt-4">
                    {section.title && <h3 className="font-semibold">{section.title}</h3>}
                    <ol className="mt-1 list-decimal space-y-1 pl-6">
                        {section.rows.map((row) => (
                            <li key={row.id}>{row.instruction}</li>
                        ))}
                    </ol>
                </section>
            ))}

            {/* ---------- BUTTONS ---------- */}
            <div className="mt-8 flex flex-wrap gap-3">
                {/* Button for starting a project, purple because it's the main thing to do here */}
                {/* A form, so it works even before JavaScript has loaded */}
                <form action={startProject.bind(null, pattern.id)}>
                    <button
                        type="submit"
                        className="cursor-pointer rounded bg-[#6b4c9a] px-4 py-2 font-semibold text-white hover:bg-[#5a3f85]"
                    >
                        Start project
                    </button>
                </form>

                {/* Button for editing the pattern */}
                <Link
                    href={`/patterns/${pattern.id}/edit`}
                    className="rounded border px-4 py-2"
                >
                    Edit
                </Link>

                {/* Button for deleting the pattern */}
                <ConfirmDeleteButton
                    deleteAction={deletePattern.bind(null, pattern.id)}
                    label="Delete pattern"
                    question="Are you sure you want to delete this pattern?"
                />
            </div>
        </article>
    );
}

// ---------- PAGE ----------

export default function PatternPage({ params }: Props) {
    return (
        <main className="mx-auto w-full max-w-3xl p-4">
            <Link href="/patterns" className="text-sm underline">
                ← Back to my patterns
            </Link>

            <Suspense fallback={<LoadingText />}>
                <PatternDetails params={params} />
            </Suspense>
        </main>
    );
}
