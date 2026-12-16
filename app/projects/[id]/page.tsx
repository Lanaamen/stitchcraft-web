import { Suspense } from "react";

type Props = { params: Promise<{ id: string }> };

// Placeholder – replaced by the row tracker in the next card
async function ProjectInfo({ params }: Props) {
  const { id } = await params;
  return <p>Project {id} started! The row tracker comes next.</p>;
}

export default function ProjectPage({ params }: Props) {
  return (
    <main className="mx-auto max-w-xl p-4">
      <Suspense fallback={<p>Loading...</p>}>
        <ProjectInfo params={params} />
      </Suspense>
    </main>
  );
}
