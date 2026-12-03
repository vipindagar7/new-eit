// Types for @/data/home/programs (moved out of the data folder; the data itself is plain JS/JSON).
import type { CallToAction } from "@/types";

export interface ProgramsSectionContent {
  eyebrow: string;
  /** One entry per line. The last line is shown in the muted supporting colour. */
  title: string[];
  description: string;
  /** Short line at the top right, beside the previous / next buttons. */
  intro: string;
  /** Time each program stays in front, in milliseconds. */
  intervalMs: number;
  action: CallToAction;
}
