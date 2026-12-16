import Link from "next/link";
import { cookies } from "next/headers";
import { logout } from "../lib/actions";
import Image from "next/image";

// Shown at the top of every page, but only when logged in –
// the landing page and login/register stay clean
export default async function SiteHeader() {
    const cookieStore = await cookies();
    if (!cookieStore.has("token")) return null;

    return (
        <header className="border-b">
            <nav className="mx-auto flex max-w-xl items-center justify-between p-4">
                {/* Big name on the left – also takes you home, like on most sites */}
                <Link href="/home">
                    <Image
                        src="/images/stitchcraft.png"
                        alt="Handwritten logo of the word Stitchcraft"
                        width={330}
                        height={98}
                        loading="eager"
                    />
                </Link>

                <div className="flex items-center gap-3">
                    <Link href="/home" className="rounded border px-2 py-1 text-sm">
                        Home
                    </Link>

                    <form action={logout}>
                        <button type="submit" className="rounded border px-2 py-1 text-sm">
                            Log out
                        </button>
                    </form>
                </div>
            </nav>
        </header>
    );
}
