import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiFetch } from "../../lib/api";
import ConfirmDeleteButton from "../../ui/confirm-delete-button";
import { toggleRow, deleteProject } from "../../lib/actions";
import RowCheckbox from "../../ui/row-checkbox";
import LoadingText from "@/app/ui/loading-text";
import { getUserName } from "../../lib/session";

type ProjectRow = {
    rowProgressId: number;
    rowNumber: number;
    instruction: string;
    isDone: boolean;
    isHeading: boolean;
};

type ProjectDetail = {
    id: number;
    patternId: number;
    patternTitle: string;
    isFinished: boolean;
    doneRows: number;
    totalRows: number;
    rows: ProjectRow[];
};

type Props = { params: Promise<{ id: string }> };

// ---------- ROW TRACKER ----------

async function RowTracker({ params }: Props) {
    const { id } = await params;

    const res = await apiFetch(`/api/projects/${id}`);
    if (res.status === 404) notFound();

    const project: ProjectDetail = await res.json();

    // The first row that isn't ticked is where you are in the pattern
    const nextRow = project.rows.find((r) => !r.isHeading && !r.isDone);

    const name = await getUserName();

    return (
        <article className="mt-4">
            <h1 className="text-2xl font-bold">{project.patternTitle}</h1>

            {/* Progress as text AND as a bar, the bar alone says nothing to a screen reader */}
            <div className="mt-2">
                <p>
                    {project.doneRows} of {project.totalRows} rows done
                </p>
                <progress
                    value={project.doneRows}
                    max={project.totalRows}
                    aria-label="Project progress"
                    className="mt-1 h-3 w-full accent-purple-600"
                />
            </div>

            {project.isFinished && (
                <div role="status" className="mt-4 rounded border p-4 text-center">
                    <p className="text-xl font-bold">
                        All hail {name ?? "you"}, the stitch witch!
                    </p>
                    <p className="opacity-70">Yet another project spell cast!</p>
                </div>
            )}

            <ul className="mt-6 space-y-2">
                {project.rows.map((row, i) =>
                    row.isHeading ? (
                        // A section title, no checkbox, just a subheading
                        <li key={`heading-${i}`} className="pt-4">
                            <h2 className="text-lg font-semibold">{row.instruction}</h2>
                        </li>
                    ) : (
                        <li key={row.rowProgressId}>
                            <RowCheckbox
                                rowNumber={row.rowNumber}
                                instruction={row.instruction}
                                isDone={row.isDone}
                                isNext={row.rowProgressId === nextRow?.rowProgressId}
                                toggleAction={toggleRow.bind(null, project.id, row.rowProgressId)}
                            />
                        </li>
                    )
                )}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={`/patterns/${project.patternId}`} className="text-sm underline">
                    See the pattern
                </Link>

                <ConfirmDeleteButton
                    deleteAction={deleteProject.bind(null, project.id)}
                    label="Delete project"
                    question="Delete this project? Your ticked rows will be gone, but the pattern stays."
                />
            </div>
        </article>
    );
}

// ---------- PAGE ----------

export default function ProjectPage({ params }: Props) {
    return (
        <main className="mx-auto w-full max-w-3xl p-4">
            <Suspense fallback={<LoadingText />}>
                <RowTracker params={params} />
            </Suspense>
        </main>
    );
}
