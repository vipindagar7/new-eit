// Types for @/data/home/centres (moved out of the data folder; the data itself is plain JS/JSON).
import type { CallToAction } from "@/types";

export interface SlideshowSection {
  eyebrow: string;
  /** One entry per line. */
  title: string[];
  description: string;
  /** Bold line shown above the description. */
  lead?: string;
  /** Time each slide stays on screen, in milliseconds. */
  intervalMs: number;
  action?: CallToAction;
}
