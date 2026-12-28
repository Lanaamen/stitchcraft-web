import Link from "next/link";
import Image from "next/image";
import ApiStatus from "./ui/api-status";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-purple-50 p-8 text-center">
      <Image
        src="/images/grimoire-colored.png"
        alt=""
        width={150}
        height={114}
        priority
        className="h-[150px] w-auto"
      />

      <h1 className="text-4xl font-bold">Stitchcraft</h1>

      {/* max-w-md keeps the text from getting too wide */}
      <p className="max-w-md text-lg">
        A quiet little corner of magic for crocheters and knitters,
        think of this as your personal grimoire for all your patterns.
      </p>

      {/* Sign up is the main button, Log in only has a border */}
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/register"
          className="rounded-lg bg-[#6b4c9a] px-5 py-3 font-semibold text-white hover:bg-[#5a3f85]"
        >
          Sign up
        </Link>
        <Link
          href="/login"
          className="rounded-lg border border-[#6b4c9a] bg-white px-5 py-3 font-semibold text-[#6b4c9a] hover:bg-[#6b4c9a]/10"
        >
          Log in
        </Link>
      </div>

      {/* Small connection check at the bottom */}
      <ApiStatus />
    </main>
  );
}
