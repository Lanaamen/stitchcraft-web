import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { apiFetch, readJson } from "../../lib/api";
import { deleteProject } from "../../lib/actions";
import { getUserName } from "../../lib/session";
import { categoryIcon } from "../../lib/categories";
import ConfirmDeleteButton from "../../ui/confirm-delete-button";
import RowList from "../../ui/row-list";
import LoadingText from "../../ui/loading-text";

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
    category: string;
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

    const project: ProjectDetail = await readJson(res);

    // The first row that isn't ticked is where you are in the pattern
    const nextRow = project.rows.find((r) => !r.isHeading && !r.isDone);

    const name = await getUserName();

    return (
        <article className="mt-4">
            {/* ---------- TITLE ---------- */}
            {/* Same drawing as on the pattern, so you know which project it is at a glance */}
            <div className="flex items-center gap-4">
                <Image
                    src={categoryIcon(project.category)}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                />
                <h1 className="text-2xl font-bold">{project.patternTitle}</h1>
            </div>

            {/* Progress as text AND as a bar, the bar alone says nothing to a screen reader */}
            <div className="mt-4">
                <p>
                    {project.doneRows} of {project.totalRows} rows done
                </p>
                <progress
                    value={project.doneRows}
                    max={project.totalRows}
                    aria-label="Project progress"
                    className="mt-1 h-3 w-full accent-[#6b4c9a]"
                />
            </div>

            {project.isFinished && (
                <div
                    role="status"
                    // Picture on top on phones, side by side from sm and up
                    className="mt-4 flex flex-col items-center gap-4 rounded border p-4 text-center sm:flex-row sm:text-left"
                >
                    <Image
                        src="/images/hand-hook.png"
                        alt=""
                        width={120}
                        height={124}
                        className="shrink-0" // Keeps the picture from getting squeezed by the text
                    />
                    <div>
                        <p className="text-xl font-bold">
                            All hail {name ?? "you"}, the stitch witch!
                        </p>
                        <p className="opacity-70">Yet another project spell cast!</p>
                    </div>
                </div>
            )}

            {/* Shows the rows not done yet + the last few ticked, with buttons for the rest */}
            <RowList
                projectId={project.id}
                rows={project.rows}
                nextRowId={nextRow?.rowProgressId}
            />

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
