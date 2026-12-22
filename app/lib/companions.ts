import { cookies } from "next/headers";

// ---------- COMPANIONS ----------
// The characters that can say hi on Home. Add a new drawing here and it shows up everywhere.

export const companions = [
  {
    id: "yarn-witch",
    name: "The yarn witch",
    image: "/images/witch-colored.png",
    width: 145,
    height: 150,
  },
  {
    id: "startled-witch",
    name: "The startled witch",
    image: "/images/witch-notfound.png",
    width: 145,
    height: 150,
  },
];

export type Companion = (typeof companions)[number];

// An unknown or missing id falls back to the first one
export function findCompanion(id?: string): Companion {
  return companions.find((c) => c.id === id) ?? companions[0];
}

// Reads the choice from the cookie, so it has to be used inside <Suspense>
export async function getCompanion(): Promise<Companion> {
  const store = await cookies();
  return findCompanion(store.get("companion")?.value);
}
