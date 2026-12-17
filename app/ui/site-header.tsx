import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import NavLinks from "./nav-links";
import { getUserName } from "../lib/session";

// Shown at the top of every page, but only when logged in
export default async function SiteHeader() {
  const cookieStore = await cookies();
  if (!cookieStore.has("token")) return null;

  // Read here on the server, then handed to the menu
  const name = await getUserName();

  return (
    <header className="border-b border-purple-200 bg-purple-50">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 pt-5">
        {/* The logo in the middle, and it takes you home */}
        <Link href="/home">
          <Image
            src="/images/stitchcraft.png"
            alt="Stitchcraft"
            width={283}
            height={84}
            loading="eager"
          />
        </Link>

        <NavLinks name={name} />
      </div>
    </header>
  );
}
