"use client";

import { useState } from "react";

type Props = {
  deleteAction: () => Promise<void>;
};

// Two step delete: deleting a pattern also deletes every project made from it, so one misclick shouldn't be enough.
// I didn't use confirm() since it blocks the page and can't be styled.
export default function DeletePatternButton({ deleteAction }: Props) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded border px-4 py-2 text-red-700"
      >
        Delete
      </button>
    );
  }

  return (
    // role="alert" makes screen readers read the question out loud
    <div role="alert" className="w-full rounded border border-red-300 p-3">
      <p>Delete this pattern? Projects made from it will be deleted too.</p>

      <div className="mt-2 flex gap-3">
        <form action={deleteAction}>
          <button type="submit" className="rounded border border-red-700 px-4 py-2 text-red-700">
            Yes, delete
          </button>
        </form>

        {/* autoFocus on Cancel, so pressing Enter by mistake doesn't delete */}
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          className="rounded border px-4 py-2"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
