"use client"; // usePathname only works in the browser

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "../lib/actions"
import { Moon } from "lucide-react";;
import UserMenu from "./user-menu";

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
      {name && <UserMenu name={name} />}
    </nav>
  );
}
