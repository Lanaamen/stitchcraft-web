"use client"; // Error pages have to be client components in Next.js

import Link from "next/link";
import Image from "next/image";

// simple error page, shows up when a page crashes (e.g. Render is asleep)
// Next.js hides the real error message online, so the text here is my own
export default function Error({ reset }: { error: Error; reset: () => void }) {
    return (
        <main className="mx-auto flex w-full max-w-md flex-col items-center gap-4 p-8 text-center">
            <Image
                src="/images/witch-notfound.png"
                alt="Witch with purple hat and brown hair, with a surprised expression"
                width={200}
                height={199}
                loading="eager"
            />

            <h1 className="text-3xl font-bold">Uh oh! Something went wrong</h1>

            <p className="text-lg opacity-70">
                The server might still be waking up. Give it a minute and try again.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
                {/* reset() tries to load the page again */}
                <button
                    type="button"
                    onClick={() => reset()}
                    className="cursor-pointer rounded-lg bg-[#6b4c9a] px-5 py-3 font-semibold text-white hover:bg-[#5a3f85]"
                >
                    Try again
                </button>

                <Link
                    href="/home"
                    className="rounded-lg border border-[#6b4c9a] px-5 py-3 font-semibold text-[#6b4c9a] hover:bg-[#6b4c9a]/10"
                >
                    Back to home
                </Link>
            </div>
        </main>
    );
}
