import Image from "next/image";
import Link from "next/link";

// ---------- EMPTY STATE ----------
// Shown when a list has nothing in it yet, so the page isn't just blank

type Props = {
  image: string;        // Path in /public, e.g. "/images/grimoire-colored.png"
  title: string;
  text: string;
  buttonText?: string;  // Optional, skip it if the page already has a button
  buttonHref?: string;
};

export default function EmptyState({ image, title, text, buttonText, buttonHref }: Props) {
  return (
    <div className="flex flex-col items-center p-8 text-center">
      {/* alt="" because the picture is just decoration, the text says it all */}
      <Image src={image} alt="" width={160} height={160} className="h-40 w-auto" />

      <h2 className="mt-4 text-xl font-semibold text-purple-900">{title}</h2>
      <p className="mt-1 opacity-80">{text}</p>

      {/* Only shows when both text and link are given */}
      {buttonText && buttonHref && (
        <Link
          href={buttonHref}
          className="mt-4 rounded bg-[#6b4c9a] px-4 py-2 text-white hover:bg-[#5a3f85]"
        >
          {buttonText}
        </Link>
      )}
    </div>
  );
}
