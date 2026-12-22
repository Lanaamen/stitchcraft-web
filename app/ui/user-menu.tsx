"use client"; // Needs useState to open and close the menu

import { useEffect, useRef, useState } from "react";
import { Moon, ChevronDown } from "lucide-react";
import { logout } from "../lib/actions";
import Link from "next/link";

// ---------- USER MENU ----------
// Click your name to open a small menu with Log out.
// Closes again with Escape or a click somewhere else on the page.

export default function UserMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Click outside the menu closes it
    function onClick(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    }
    // Escape closes it too, so it works with the keyboard
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative ml-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        // Tells screen readers that this opens a menu, and if it's open
        aria-expanded={open}
        aria-controls="user-menu"
        className="flex cursor-pointer items-center gap-1 rounded px-2 py-2 text-sm hover:bg-[#6b4c9a]/10"
      >
        <Moon aria-hidden="true" size={16} />
        <span className="sr-only">Signed in as </span>
        <span className="font-semibold">{name}</span>
        {/* The arrow turns when the menu is open */}
        <ChevronDown
          aria-hidden="true"
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id="user-menu"
          className="absolute right-0 z-10 mt-1 w-36 rounded border border-[#6b4c9a]/30 bg-white p-1 shadow-md"
        >
          <Link
            href="/profile"
            onClick={() => setOpen(false)} // Closes the menu when you go there
            className="block rounded px-3 py-2 text-sm hover:bg-[#6b4c9a]/10"
          >
            Profile
          </Link>

          <form action={logout}>
            <button
              type="submit"
              className="w-full cursor-pointer rounded px-3 py-2 text-left text-sm hover:bg-[#6b4c9a]/10"
            >
              Log out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
