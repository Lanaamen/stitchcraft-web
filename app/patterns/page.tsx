import { logout } from "../lib/actions";

export default function PatternsPage() {
  return (
    <main className="p-4">
      <h1>My patterns</h1>

      {/* The form calls logout on the server when you click the button */}
      <form action={logout}>
        <button type="submit" className="rounded border px-2 py-1">
          Log out
        </button>
      </form>
    </main>
  );
}
