import { Fragment } from "react";

/** Renders text where **double asterisks** mark bold words (the labs content uses this for key terms). */
export function InlineBold({ text, className }: { text: string; className?: string }) {
  const parts = text.split("**");
  return (
    <span className={className}>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-bold text-primary">
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </span>
  );
}
