import Link from "next/link";
import ApiStatus from "./ui/api-status";
import Image from "next/image";

export default function Home() {
  return (
    // The whole page. min-h-screen = full height, p-8 = space at the edges
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      {/* Heading */}
      <h1 className="text-4xl font-bold">Stitchcraft</h1>

      <h1>
        <Image
          src="/images/kettle-colored.png"
          alt="Dark purple cauldron with lime green liquid inside, and a wooden spoon stirring it"
          width={250}
          height={98}
          priority
        />
      </h1>

      {/* Description. max-w-md = keeps the text from getting too wide */}
      <p className="max-w-md">
        A quiet little corner of magic for crocheters and knitters,
        <br />
        think of this as your personal grimoire for all your patterns.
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
