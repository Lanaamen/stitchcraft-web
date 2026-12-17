import Link from "next/link";
import Image from "next/image";

// simple 404 page
export default function NotFound() {
    return (
        <main className="mx-auto flex w-full max-w-md flex-col items-center gap-4 p-8 text-center">
            <Image
                src="/images/witch-notfound.png"
                alt="Witch with purple hat and brown hair, with a surprised expression"
                width={200}
                height={199}
                loading="eager"
            />

            <h1 className="text-3xl font-bold">Uh oh! </h1>

            <p className="text-lg opacity-70">
                The page you're looking for isn't in the grimoire.
            </p>

            <Link
                href="/home"
                className="rounded-lg bg-[#6b4c9a] px-5 py-3 font-semibold text-white hover:bg-[#5a3f85]"
            >
                Back to home
            </Link>
        </main>
    );
}
