"use client"; // Needs useState for the show/hide buttons

import { useState } from "react";
import RowCheckbox from "./row-checkbox";
import { toggleRow } from "../lib/actions";

type ProjectRow = {
  rowProgressId: number;
  rowNumber: number;
  instruction: string;
  isDone: boolean;
  isHeading: boolean;
};

type Props = {
  projectId: number;
  rows: ProjectRow[];
  nextRowId: number | undefined; // The "you are here" row
};

// How many finished rows stay visible in the default view
const KEEP_DONE = 3;

// recent = the last few finished rows, all = every row, none = no finished rows at all
type Mode = "recent" | "all" | "none";

// ---------- ROW ORDER ----------

// Rows in a section have to be done in order, but sections are free,
// so you can start on the arms even if the head isn't finished.
// A section = the rows between two headings.
// Locked means: can't tick it yet (the row before isn't done)
// or can't untick it (the row after is already done)
function findLockedRows(rows: ProjectRow[]) {
  const locked = new Set<number>();

  rows.forEach((row, i) => {
    if (row.isHeading) return;

    const before = rows[i - 1];
    const after = rows[i + 1];

    if (!row.isDone && before && !before.isHeading && !before.isDone) {
      locked.add(i);
    }
    if (row.isDone && after && !after.isHeading && after.isDone) {
      locked.add(i);
    }
  });

  return locked;
}

export default function RowList({ projectId, rows, nextRowId }: Props) {
  const [mode, setMode] = useState<Mode>("recent");
  const locked = findLockedRows(rows);

  // Positions of all finished rows, in pattern order
  const doneIndexes = rows
    .map((row, i) => (!row.isHeading && row.isDone ? i : -1))
    .filter((i) => i !== -1);

  const hiddenList =
    mode === "all" ? [] :
    mode === "none" ? doneIndexes :
    doneIndexes.slice(0, -KEEP_DONE);
  const hidden = new Set(hiddenList);

  // A heading only shows if at least one row under it is visible
  function headingVisible(i: number) {
    for (let j = i + 1; j < rows.length && !rows[j].isHeading; j++) {
      if (!hidden.has(j)) return true;
    }
    return false;
  }

  // The three choices, shown as small buttons
  const options: { value: Mode; label: string }[] = [
    { value: "recent", label: `Last ${KEEP_DONE} finished` },
    { value: "all", label: "All rows" },
    { value: "none", label: "Hide finished" },
  ];

  return (
    <div className="mt-6">
      {/* Only show the buttons when there's something finished to hide */}
      {doneIndexes.length > 0 && (
        <div role="group" aria-label="Which rows to show" className="mb-3 flex flex-wrap gap-2">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setMode(option.value)}
              // aria-pressed tells screen readers which choice is on
              aria-pressed={mode === option.value}
              className={`cursor-pointer rounded-full border px-3 py-1 text-sm ${
                mode === option.value
                  ? "border-[#6b4c9a] bg-[#6b4c9a] text-white"
                  : "border-[#6b4c9a]/30 hover:bg-[#6b4c9a]/10"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {/* Tells you rows are hidden, so it doesn't look like they're gone */}
      {hidden.size > 0 && (
        <p className="mb-2 text-sm opacity-70">
          {hidden.size} finished {hidden.size === 1 ? "row is" : "rows are"} hidden.
        </p>
      )}

      <ul className="space-y-2">
        {rows.map((row, i) => {
          if (row.isHeading) {
            if (!headingVisible(i)) return null;
            return (
              // A section title, no checkbox, just a subheading
              <li key={`heading-${i}`} className="pt-4">
                <h2 className="text-lg font-semibold">{row.instruction}</h2>
              </li>
            );
          }

          if (hidden.has(i)) return null;

          return (
            <li key={row.rowProgressId}>
              <RowCheckbox
                rowNumber={row.rowNumber}
                instruction={row.instruction}
                isDone={row.isDone}
                isNext={row.rowProgressId === nextRowId}
                isLocked={locked.has(i)}
                toggleAction={toggleRow.bind(null, projectId, row.rowProgressId)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
