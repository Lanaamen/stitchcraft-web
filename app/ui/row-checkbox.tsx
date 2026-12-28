"use client";

import { useOptimistic, useTransition } from "react";

type Props = {
  rowNumber: number;
  instruction: string;
  isDone: boolean;
  isNext: boolean; // The first row that isn't done, "you are here"
  isLocked: boolean; // Can't be ticked yet (row before isn't done) or unticked (a later row is done)
  toggleAction: (isDone: boolean) => Promise<void>;
};

export default function RowCheckbox({ rowNumber, instruction, isDone, isNext, isLocked, toggleAction }: Props) {
  // useOptimistic ticks the box right away, before the API has answered
  // otherwise there's a small delay that feels broken when you're mid-row.
  // If the API fails, it goes back to how it was.
  const [optimisticDone, setOptimisticDone] = useOptimistic(isDone);
  const [, startTransition] = useTransition();

  function handleChange(checked: boolean) {
    if (isLocked) return; // extra safety, the box is disabled anyway
    startTransition(async () => {
      setOptimisticDone(checked);
      await toggleAction(checked);
    });
  }

  return (
    // The whole row is a <label>, so you can click the text too, a bigger target
    <label
      title={isLocked ? "Finish the rows in order, one stitch at a time" : undefined}
      className={`flex items-start gap-3 rounded border p-3 ${
        isNext ? "border-2 border-[#6b4c9a]" : ""
      } ${isLocked ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <input
        type="checkbox"
        checked={optimisticDone}
        disabled={isLocked}
        onChange={(e) => handleChange(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-[#6b4c9a] disabled:cursor-not-allowed"
      />

      {/* Done rows: crossed out AND faded. Locked rows that aren't done: just a bit faded */}
      <span
        className={
          optimisticDone ? "line-through opacity-60" : isLocked ? "opacity-50" : ""
        }
      >
        <span className="font-semibold">Row {rowNumber}:</span> {instruction}
      </span>

      {isNext && !optimisticDone && (
        <span className="ml-auto shrink-0 text-sm font-semibold text-[#6b4c9a]">
          You are here
        </span>
      )}
    </label>
  );
}
