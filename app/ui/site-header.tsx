import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import NavLinks from "./nav-links";

// Shown at the top of every page, but only when logged in –
// the landing page and login/register stay clean
export default async function SiteHeader() {
  const cookieStore = await cookies();
  if (!cookieStore.has("token")) return null;

  return (
    <header className="border-b border-purple-200 bg-purple-50">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 pt-5">
        {/* The logo in the middle, and it takes you home */}
        <Link href="/home">
          <Image
            src="/images/stitchcraft.png"
            alt="Handwritten word 'Stitchcraft'"
            width={330}
            height={84}
            loading="eager"
          />
        </Link>

        <NavLinks />
      </div>
    </header>
  );
}
