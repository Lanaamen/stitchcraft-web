import Link from "next/link";
import ApiStatus from "./ui/api-status";

export default function Home() {
  return (
    // The whole page. min-h-screen = full height, p-8 = space at the edges
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">

      {/* Image placeholder. Replace with <Image> later */}
      <div className="flex h-48 w-48 items-center justify-center rounded border border-dashed">
        Image
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold">Stitchcraft</h1>

      {/* Description. max-w-md = keeps the text from getting too wide */}
      <p className="max-w-md">
        Save your crochet and knitting patterns, start a project and tick off
        each row as you go. Your progress is saved, so you never lose your place.
      </p>

      {/* Buttons side by side */}
      <div className="flex gap-4">
        <Link href="/login" className="rounded border px-4 py-2">
          Log in
        </Link>
        <Link href="/register" className="rounded border px-4 py-2">
          Sign up
        </Link>
      </div>

      {/* Small connection check at the bottom */}
      <ApiStatus />
    </main>
  );
}
