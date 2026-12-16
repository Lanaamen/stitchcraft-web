"use client";

import { useOptimistic, useTransition } from "react";

type Props = {
  rowNumber: number;
  instruction: string;
  isDone: boolean;
  isNext: boolean; // The first row that isn't done, "you are here"
  toggleAction: (isDone: boolean) => Promise<void>;
};

export default function RowCheckbox({ rowNumber, instruction, isDone, isNext, toggleAction }: Props) {
  // useOptimistic ticks the box right away, before the API has answered
  // otherwise there's a small delay that feels broken when you're mid-row.
  // If the API fails, it goes back to how it was.
  const [optimisticDone, setOptimisticDone] = useOptimistic(isDone);
  const [, startTransition] = useTransition();

  function handleChange(checked: boolean) {
    startTransition(async () => {
      setOptimisticDone(checked);
      await toggleAction(checked);
    });
  }

  return (
    // The whole row is a <label>, so you can click the text too, a bigger target
    <label
      className={`flex cursor-pointer items-start gap-3 rounded border p-3 ${
        isNext ? "border-2 border-purple-600" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={optimisticDone}
        onChange={(e) => handleChange(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-purple-600"
      />

      {/* Done rows: crossed out AND faded, not only a color change */}
      <span className={optimisticDone ? "line-through opacity-60" : ""}>
        <span className="font-semibold">Row {rowNumber}:</span> {instruction}
      </span>

      {isNext && !optimisticDone && (
        <span className="ml-auto shrink-0 text-sm font-semibold text-purple-700">
          You are here
        </span>
      )}
    </label>
  );
}
