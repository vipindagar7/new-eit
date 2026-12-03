// Types for @/data/home/about (moved out of the data folder; the data itself is plain JS/JSON).
import type { CallToAction } from "@/types";

export interface AboutContent {
  eyebrow: string;
  /** Headline. Use "\n" to break it into lines. */
  title: string;
  description: string;
  primaryAction?: CallToAction;
  secondaryAction?: CallToAction;
  /** Words shown on the floating card over the image (one per line). */
  card: string[];
  /** Small caption under the image. */
  caption?: string;
  /** How many slanted parts the hero image splits into (3 or 4 works best). */
  panelCount: number;
}
