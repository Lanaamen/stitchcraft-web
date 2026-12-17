"use client"; // usePathname only works in the browser

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "../lib/actions"
import { Moon } from "lucide-react";;

// Add new menu items here, the menu wraps onto a new row on small screens
const links = [
  { href: "/home", label: "Home" },
  { href: "/patterns", label: "Patterns" },
  { href: "/projects", label: "Projects" },
];

type Props = {
  name: string | null; // Read from the token in SiteHeader
};

export default function NavLinks({ name }: Props) {
  const pathname = usePathname();

  // "Patterns" stays marked on /patterns/5 and /patterns/new too
  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <nav
      aria-label="Main"
      className="flex w-full flex-wrap items-center justify-center gap-1 border-t border-purple-200 py-2"
    >
      {links.map((link) => {
        const active = isActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            // aria-current tells screen readers which page you're on
            aria-current={active ? "page" : undefined}
            className={`border-b-4 px-4 py-2 ${active
                ? "border-purple-700 font-semibold text-purple-900"
                : "border-transparent hover:border-purple-200"
              }`}
          >
            {link.label}
          </Link>
        );
      })}

      {/* Who's logged in, just the name and an icon */}
      {name && (
        <span className="ml-2 flex items-center gap-1 px-2 py-2 text-sm opacity-70">
          <Moon aria-hidden="true" size={16} />
          {/* Screen readers hear "Signed in as "username"" */}
          <span className="sr-only">Signed in as </span>
          <span className="font-semibold">{name}</span>
        </span>
      )}

      <form action={logout}>
        <button
          type="submit"
          className="cursor-pointer border-b-4 border-transparent px-4 py-2 hover:border-purple-200"
        >
          Log out
        </button>
      </form>
    </nav>
  );
}
