import type { ReactNode } from "react";
import { reportMissing } from "@/lib/missing-data";

interface SectionNoteProps {
  /** What is missing, e.g. "No recruiter quotes yet". Written to the server log. */
  title: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Stands where content has not been supplied yet. Nothing is shown to visitors: the gap is written to the server
 * log ("[data-missing] Page: <title>") so it can be filled in. A PageSection whose only content is a SectionNote is
 * left out entirely (see PageSection).
 */
export function SectionNote({ title }: SectionNoteProps) {
  reportMissing("Page", title);
  return null;
}
