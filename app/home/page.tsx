import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "../lib/api";
import { getUserName } from "../lib/session";
import type { ProjectSummary } from "../lib/types";
import Image from "next/image";

// The logged-in home page. It grows with the app.

// ---------- GREETING ----------

async function Greeting() {
  const name = await getUserName();
  return (
    <div className="flex items-center gap-4">
      <Image
        src="/images/witch-colored.png"
        alt=""
        width={120}
        height={124}
        loading="eager"
      />
      <h1 className="text-3xl font-bold">
        Welcome back{name ? `, ${name}` : ""}!
      </h1>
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
      <p className="text-sm opacity-60">
        No project in progress. Open a pattern and press Start project.
      </p>
    );
  }

  return (
    <div>
      <p className="font-semibold">{latest.patternTitle}</p>
      <p className="text-sm">
        {latest.doneRows} of {latest.totalRows} rows done
      </p>
      <progress
        value={latest.doneRows}
        max={latest.totalRows}
        aria-label={`${latest.patternTitle} progress`}
        className="mt-1 h-2 w-full accent-purple-600"
      />
      <Link
        href={`/projects/${latest.id}`}
        className="mt-3 inline-block rounded border px-4 py-2 font-semibold"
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
    <p className="text-sm opacity-60">
      {patterns.length === 0 ? "No patterns yet" : `${patterns.length} saved`}
    </p>
  );
}

async function ProjectCount() {
  const res = await apiFetch("/api/projects");
  const projects: ProjectSummary[] = await res.json();
  const inProgress = projects.filter((p) => !p.isFinished).length;
  return (
    <p className="text-sm opacity-60">
      {projects.length === 0 ? "No projects yet" : `${inProgress} in progress`}
    </p>
  );
}

// ---------- PAGE ----------

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-xl space-y-6 p-4">
      <Suspense fallback={<h1 className="text-3xl font-bold">Welcome back! ✨</h1>}>
        <Greeting />
      </Suspense>

      <section className="rounded border p-4">
        <h2 className="mb-2 font-semibold">Continue where you left off</h2>
        <Suspense fallback={<p className="text-sm opacity-60">Loading...</p>}>
          <ContinueProject />
        </Suspense>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/patterns" className="block rounded border p-4 hover:bg-purple-50">
          <h2 className="font-semibold">My patterns</h2>
          <Suspense fallback={<p className="text-sm opacity-60">Loading...</p>}>
            <PatternCount />
          </Suspense>
        </Link>

        <Link href="/projects" className="block rounded border p-4 hover:bg-purple-50">
          <h2 className="font-semibold">My projects</h2>
          <Suspense fallback={<p className="text-sm opacity-60">Loading...</p>}>
            <ProjectCount />
          </Suspense>
        </Link>

        <Link href="/patterns/new" className="block rounded border p-4 hover:bg-purple-50">
          <h2 className="font-semibold">New pattern</h2>
          <p className="text-sm opacity-60">Add one to your grimoire</p>
        </Link>
      </div>
    </main>
  );
}
