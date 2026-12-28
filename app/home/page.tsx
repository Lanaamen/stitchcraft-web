import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { apiFetch, readJson } from "../lib/api";
import type { ProjectSummary } from "../lib/types";
import { categoryIcon } from "../lib/categories";
import { getCompanion } from "../lib/companions";
import LoadingText from "../ui/loading-text";

// ---------- GREETING ----------
// Shows the companion you picked on your profile. Reads a cookie, so it sits in <Suspense>
async function Greeting() {
    const companion = await getCompanion();

    return (
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">
            <Image
                src={companion.image}
                alt=""
                width={companion.width}
                height={companion.height}
                loading="eager"
                className="h-[150px] w-auto object-contain"
            />
            <div>
                <h1 className="text-3xl font-bold">
                    Greetings fellow <span className="whitespace-nowrap">yarn sorcerer!</span>
                </h1>
                <p className="mt-1 text-lg opacity-70">Get your wand ready and flip through your grimoire...</p>
            </div>
        </div>
    );
}

// ---------- CONTINUE WHERE YOU LEFT OFF ----------

async function ContinueProject() {
    const res = await apiFetch("/api/projects");
    const projects: ProjectSummary[] = await readJson(res);

    // The API sorts by last opened, so the first unfinished one
    // is the project you were working on most recently
    const latest = projects.find((p) => !p.isFinished);

    // No project yet: the pink yarn ball and a hint
    if (!latest) {
        return (
            <div className="flex items-center gap-6">
                <Image
                    src="/images/yarn-colored.png"
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 object-contain"
                />
                <p className="text-sm opacity-70">
                    No project in progress. Open a pattern and press Start project.
                </p>
            </div>
        );
    }

    return (
        // Phone: icon + Continue on top, then title, then progress, all from the left.
        // From sm and up: icon, text and button on one row
        <div className="flex flex-wrap items-center gap-x-4 gap-y-4 sm:flex-nowrap sm:gap-6">
            {/* The drawing for this project's category, so you see what it is at once */}
            <Image
                src={categoryIcon(latest.category)}
                alt=""
                width={64}
                height={64}
                className="order-1 h-16 w-16 shrink-0 object-contain"
            />

            {/* Next to the icon on phones, moves to the end on bigger screens */}
            <Link
                href={`/projects/${latest.id}`}
                className="order-2 rounded-lg bg-[#6b4c9a] px-5 py-3 font-semibold text-white hover:bg-[#5a3f85] sm:order-3"
            >
                Continue
            </Link>

            {/* Full width on phones so it drops to its own rows, in the middle on bigger screens */}
            <div className="order-3 w-full min-w-0 space-y-2 sm:order-2 sm:w-auto sm:flex-1">
                <p className="text-xl font-semibold">{latest.patternTitle}</p>
                <p className="text-sm opacity-70">
                    {latest.doneRows} of {latest.totalRows} rows done
                </p>
                <progress
                    value={latest.doneRows}
                    max={latest.totalRows}
                    aria-label={`${latest.patternTitle} progress`}
                    className="block h-2 w-full accent-[#6b4c9a]"
                />
            </div>
        </div>
    );
}

// ---------- COUNTS ----------

async function PatternCount() {
    const res = await apiFetch("/api/patterns");
    const patterns: unknown[] = await readJson(res);
    return (
        <span className="text-sm opacity-70">
            {patterns.length === 0 ? "No patterns yet" : `${patterns.length} saved`}
        </span>
    );
}

async function ProjectCount() {
    const res = await apiFetch("/api/projects");
    const projects: ProjectSummary[] = await readJson(res);
    const inProgress = projects.filter((p) => !p.isFinished).length;
    return (
        <span className="text-sm opacity-70">
            {projects.length === 0 ? "No projects yet" : `${inProgress} in progress`}
        </span>
    );
}

// ---------- PAGE ----------

// Phone: picture left, text right. From sm and up: picture on top, text under
const cardClass =
    "flex items-center gap-4 rounded-2xl border border-purple-200 bg-purple-50 p-4 hover:bg-white sm:flex-col sm:items-start sm:gap-2 sm:p-5";

// Small pictures on phones, full size from sm and up
const cardImageClass = "h-14 w-14 shrink-0 object-contain sm:h-[90px] sm:w-auto";

export default function HomePage() {
    return (
        <main className="mx-auto w-full max-w-3xl space-y-7 p-4 py-10">
            <Suspense fallback={<h1 className="text-3xl font-bold">Welcome back!</h1>}>
                <Greeting />
            </Suspense>

            {/* The picture is inside ContinueProject, since only it knows which project it is */}
            <section className="rounded-2xl border border-purple-200 bg-purple-50 p-6">
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide opacity-70">
                    Continue where you left off
                </h2>
                <Suspense fallback={<LoadingText />}>
                    <ContinueProject />
                </Suspense>
            </section>

            <div className="grid gap-3 sm:grid-cols-3 sm:gap-5">
                <Link href="/patterns" className={cardClass}>
                    <Image src="/images/grimoire-colored.png" alt="" width={109} height={90} className={cardImageClass} />
                    <div>
                        <span className="block text-lg font-semibold">My patterns</span>
                        <Suspense fallback={<LoadingText />}>
                            <PatternCount />
                        </Suspense>
                    </div>
                </Link>

                <Link href="/projects" className={cardClass}>
                    <Image src="/images/yarn-knit-colored.png" alt="" width={39} height={90} className={cardImageClass} />
                    <div>
                        <span className="block text-lg font-semibold">My projects</span>
                        <Suspense fallback={<LoadingText />}>
                            <ProjectCount />
                        </Suspense>
                    </div>
                </Link>

                <Link href="/patterns/new" className={cardClass}>
                    <Image src="/images/kettle-colored.png" alt="" width={68} height={90} className={cardImageClass} />
                    <div>
                        <span className="block text-lg font-semibold">New pattern</span>
                        <span className="text-sm opacity-70">Add one to your grimoire</span>
                    </div>
                </Link>
            </div>
        </main>
    );
}
