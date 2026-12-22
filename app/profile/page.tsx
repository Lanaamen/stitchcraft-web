import { Suspense } from "react";
import { getUserName } from "../lib/session";
import { companions, getCompanion } from "../lib/companions";
import LoadingText from "../ui/loading-text";
import CompanionForm from "../ui/companion-form";

// ---------- USERNAME ----------
// Reads the name from the login cookie, so it waits inside <Suspense>
async function UserName() {
  const name = await getUserName();
  return <span className="font-semibold">{name ?? "Unknown witch"}</span>;
}

// ---------- COMPANION PICKER ----------
// Reads the cookie to know who is picked now, then hands over to the form
async function CompanionPicker() {
  const current = await getCompanion();
  return <CompanionForm companions={companions} currentId={current.id} />;
}

// Small purple label for things that aren't built yet
function ComingSoon() {
  return (
    <span className="rounded-full bg-[#6b4c9a]/10 px-2 py-0.5 text-xs font-semibold text-[#6b4c9a]">
      Coming soon
    </span>
  );
}

const cardClass = "rounded-lg border border-[#6b4c9a]/30 bg-white p-5";
const headingClass = "mb-3 text-sm font-semibold uppercase tracking-wide opacity-70";

// ---------- PAGE ----------

export default function ProfilePage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 p-4">
      <h1 className="text-2xl font-bold">My profile</h1>

      {/* Who says hi on Home */}
      <section className={cardClass}>
        <h2 className={headingClass}>Choose who greets you in the homepage</h2>
        <Suspense fallback={<LoadingText />}>
          <CompanionPicker />
        </Suspense>
      </section>

      {/* Your username first, then what you'll be able to change later.
          Plain text, not buttons, since nothing happens yet */}
      <section className={cardClass}>
        <h2 className={headingClass}>Account settings</h2>
        <ul className="divide-y divide-[#6b4c9a]/15">
          <li className="flex items-center justify-between py-3">
            <span className="opacity-70">Username</span>
            <Suspense fallback={<LoadingText />}>
              <UserName />
            </Suspense>
          </li>
          <li className="flex items-center justify-between py-3">
            <span>Change username</span>
            <ComingSoon />
          </li>
          <li className="flex items-center justify-between py-3">
            <span>Change password</span>
            <ComingSoon />
          </li>
        </ul>
      </section>
    </main>
  );
}
