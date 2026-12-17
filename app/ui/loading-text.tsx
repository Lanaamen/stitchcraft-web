type Props = {
  text?: string;
};

// Shown while a page waits for the API.
export default function LoadingText({ text = "Untangling the yarn..." }: Props) {
  return (
    // role="status" makes screen readers say it, so they know something is happening
    <p role="status" className="mt-4 italic opacity-70">
      {text}
    </p>
  );
}
