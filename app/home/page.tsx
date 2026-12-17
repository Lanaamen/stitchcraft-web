import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { apiFetch } from "../lib/api";
import { getUserName } from "../lib/session";
import type { ProjectSummary } from "../lib/types";

// The logged-in home page. It grows with the app.

// ---------- GREETING ----------

async function Greeting() {
    const name = await getUserName();
    return (
        <div className="flex items-center gap-5">
            <Image
                src="/images/witch-colored.png"
                alt="Smiling witch with a purple hat and brown hair"
                width={110}
                height={114}
                loading="eager"
            />
            <div>
                <h1 className="text-3xl font-bold">
                    Greetings fellow yarn sorcerer!
                </h1>
                <p className="mt-1 text-lg opacity-70">
                    {name ? `${name}, your` : "Your"} grimoire is eager for your return.
                </p>
            </div>
        </div>
    );
}

// ---------- CONTINUE WHERE YOU LEFT OFF ----------

async function ContinueProject() {
    const res = await apiFetch("/api/projects");
    const projects: ProjectSummary[] = await res.json();

    // The API sorts by last opened, so the first unfinished one
    // is the project you were working on most recently
    const latest = projects.find((p) => !p.isFinished);

    if (!latest) {
        return (
            <p className="text-sm opacity-70">
                No project in progress. Open a pattern and press Start project.
            </p>
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-6">
            <div className="min-w-0 flex-1">
                <p className="text-xl font-semibold">{latest.patternTitle}</p>
                <p className="mb-2 text-sm opacity-70">
                    {latest.doneRows} of {latest.totalRows} rows done
                </p>
                <progress
                    value={latest.doneRows}
                    max={latest.totalRows}
                    aria-label={`${latest.patternTitle} progress`}
                    className="h-2 w-full accent-purple-700"
                />
            </div>

            <Link
                href={`/projects/${latest.id}`}
                className="rounded-lg bg-[#6b4c9a] px-5 py-3 font-semibold text-white hover:bg-[#5a3f85]"
            >
                Continue
            </Link>
        </div>
    );
}

// ---------- COUNTS ----------

async function PatternCount() {
    const res = await apiFetch("/api/patterns");
    const patterns: unknown[] = await res.json();
    return (
        <span className="text-sm opacity-70">
            {patterns.length === 0 ? "No patterns yet" : `${patterns.length} saved`}
        </span>
    );
}

async function ProjectCount() {
    const res = await apiFetch("/api/projects");
    const projects: ProjectSummary[] = await res.json();
    const inProgress = projects.filter((p) => !p.isFinished).length;
    return (
        <span className="text-sm opacity-70">
            {projects.length === 0 ? "No projects yet" : `${inProgress} in progress`}
        </span>
    );
}

// ---------- PAGE ----------

// The same look for all three cards: picture on top, then title and a short line
const cardClass =
    "flex flex-col items-start gap-2 rounded-2xl border border-purple-200 bg-purple-50 p-5 hover:bg-white";

export default function HomePage() {
    return (
        <main className="mx-auto w-full max-w-3xl space-y-7 p-4 py-10">
            <Suspense fallback={<h1 className="text-3xl font-bold">Welcome back!</h1>}>
                <Greeting />
            </Suspense>

            {/* The yarn sits beside the text, so the box isn't just words */}
            <section className="flex items-center gap-6 rounded-2xl border border-purple-200 bg-purple-50 p-6">
                <Image
                    src="/images/yarn-colored.png"
                    alt=""
                    width={96}
                    height={85}
                    className="hidden sm:block" // Hidden on small phones to save room
                />
                <div className="min-w-0 flex-1">
                    <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide opacity-70">
                        Continue where you left off
                    </h2>
                    <Suspense fallback={<p className="text-sm opacity-70">Loading...</p>}>
                        <ContinueProject />
                    </Suspense>
                </div>
            </section>

            <div className="grid gap-5 sm:grid-cols-3">
                <Link href="/patterns" className={cardClass}>
                    <Image src="/images/grimoire-colored.png" alt="" width={109} height={90} />
                    <span className="text-lg font-semibold">My patterns</span>
                    <Suspense fallback={<span className="text-sm opacity-70">Loading...</span>}>
                        <PatternCount />
                    </Suspense>
                </Link>

                <Link href="/projects" className={cardClass}>
                    <Image src="/images/yarn-knit-colored.png" alt="" width={39} height={90} />
                    <span className="text-lg font-semibold">My projects</span>
                    <Suspense fallback={<span className="text-sm opacity-70">Loading...</span>}>
                        <ProjectCount />
                    </Suspense>
                </Link>

                <Link href="/patterns/new" className={cardClass}>
                    <Image src="/images/kettle-colored.png" alt="" width={68} height={90} />
                    <span className="text-lg font-semibold">New pattern</span>
                    <span className="text-sm opacity-70">Add one to your grimoire</span>
                </Link>
            </div>
        </main>
    );
}
