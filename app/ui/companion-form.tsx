"use client"; // Needs useActionState for "Saving..." and the saved message

import { useActionState, useEffect, useState } from "react";
import Image from "next/image";
import { chooseCompanion, type CompanionState } from "../lib/actions";

// The same shape as in companions.ts. That file reads cookies,
// so it can't be imported here – the page sends the list in as props instead
type CompanionOption = {
    id: string;
    name: string;
    image: string;
    width: number;
    height: number;
};

type Props = { companions: CompanionOption[]; currentId: string };

const initialState: CompanionState = { saved: false };

export default function CompanionForm({ companions, currentId }: Props) {
    const [state, formAction, pending] = useActionState(chooseCompanion, initialState);

    // "Saved!" shows for a few seconds after each save, then goes away by itself.
    // Otherwise it would still be there when you come back to the page
    const [showSaved, setShowSaved] = useState(false);

    useEffect(() => {
        if (!state.saved) return;
        setShowSaved(true);
        const timer = setTimeout(() => setShowSaved(false), 3000);
        return () => clearTimeout(timer);
    }, [state]);

    return (
        <form action={formAction} className="space-y-4">
            {/* Just the pictures. The name is only for screen readers.
                Picking another picture hides "Saved!" right away */}
            <fieldset onChange={() => setShowSaved(false)}>
                <legend className="sr-only">Choose your companion</legend>
                <div className="flex flex-wrap gap-3">
                    {companions.map((c) => (
                        <label
                            key={c.id}
                            className="cursor-pointer rounded-lg border-2 border-transparent bg-white p-2 hover:bg-[#6b4c9a]/5 has-[:checked]:border-[#6b4c9a] has-[:checked]:bg-[#6b4c9a]/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#6b4c9a]"
                        >
                            <input
                                type="radio"
                                name="companion"
                                value={c.id}
                                defaultChecked={c.id === currentId}
                                className="sr-only"
                            />
                            <Image src={c.image} alt="" width={c.width} height={c.height}
                                className="h-24 w-24 object-contain" />
                            <span className="sr-only">{c.name}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="flex items-center gap-4">
                <button
                    type="submit"
                    disabled={pending}
                    className="cursor-pointer rounded bg-[#6b4c9a] px-4 py-2 text-white hover:bg-[#5a3f85] disabled:opacity-50"
                >
                    {pending ? "Saving..." : "Save"}
                </button>

                {/* role="status" makes screen readers read it out when it appears */}
                {showSaved && (
                    <p role="status" className="text-sm text-[#6b4c9a]">Saved!</p>
                )}
            </div>
        </form>
    );
}
