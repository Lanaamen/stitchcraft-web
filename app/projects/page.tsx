import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { apiFetch, readJson } from "../lib/api";
import type { ProjectSummary } from "../lib/types";
import { categoryIcon } from "../lib/categories";
import LoadingText from "../ui/loading-text";
import EmptyState from "../ui/empty-state";

// ---------- ONE CARD ----------

function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <li>
      <Link
        href={`/projects/${project.id}`}
        className="flex items-center gap-4 rounded border bg-white p-3 hover:bg-[#6b4c9a]/10"
      >
        {/* The drawing for the pattern's category. alt="" since the title says what it is */}
        <Image
          src={categoryIcon(project.category)}
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 object-contain"
        />
        <div>
          <p className="font-semibold">{project.patternTitle}</p>
          <p className="text-sm opacity-60">
            {project.doneRows} / {project.totalRows} rows
          </p>
        </div>
      </Link>
    </li>
  );
}

// ---------- LIST ----------

async function ProjectList() {
  const res = await apiFetch("/api/projects");
  const projects: ProjectSummary[] = await readJson(res);

  if (projects.length === 0) {
    return (
      <EmptyState
        image="/images/yarn-colored.png"
        title="You have no projects"
        text="Start a new project to get going."
        buttonText="Start a project"
        buttonHref="/patterns"
      />
    );
  }

  // Split in two, so the finished ones don't get in the way
  const inProgress = projects.filter((p) => !p.isFinished);
  const finished = projects.filter((p) => p.isFinished);

  return (
    <>
      <h2 className="mt-6 text-lg font-semibold">In progress ({inProgress.length})</h2>
      {inProgress.length === 0 ? (
        <p className="text-sm opacity-60">Nothing on the hook right now.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {inProgress.map((p) => <ProjectCard key={p.id} project={p} />)}
        </ul>
      )}

      {finished.length > 0 && (
        <>
          <h2 className="mt-6 text-lg font-semibold">Finished ({finished.length}) ✨</h2>
          <ul className="mt-2 space-y-2">
            {finished.map((p) => <ProjectCard key={p.id} project={p} />)}
          </ul>
        </>
      )}
    </>
  );
}

// ---------- PAGE ----------

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-4">
      <h1 className="text-2xl font-bold">My projects</h1>
      <Suspense fallback={<LoadingText />}>
        <ProjectList />
      </Suspense>
    </main>
  );
}
