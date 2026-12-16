"use client";

import { useState } from "react";

type Props = {
  deleteAction: () => Promise<void>;
  label: string;    // The first button, e.g. "Delete project"
  question: string; // What you're asked before it's gone
};

// Two step delete: so one misclick isn't enough.
export default function ConfirmDeleteButton({ deleteAction, label, question }: Props) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="cursor-pointer rounded border border-red-300 px-4 py-2 text-red-700"
      >
        {label}
      </button>
    );
  }

  return (
    // role="alert" makes screen readers read the question out loud
    <div role="alert" className="w-full rounded border border-red-300 bg-white p-3">
      <p>{question}</p>

      <div className="mt-2 flex gap-3">
        <form action={deleteAction}>
          <button
            type="submit"
            className="cursor-pointer rounded border border-red-700 px-4 py-2 text-red-700"
          >
            Yes, delete
          </button>
        </form>

        {/* autoFocus on Cancel, so pressing Enter by mistake doesn't delete */}
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          className="cursor-pointer rounded border px-4 py-2"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
