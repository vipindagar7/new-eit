// About section shown right under the hero. Edit copy here — never inside components.
// Do not add statistics or claims that have not been verified by the institute.

import type { CallToAction } from "@/types";
import { about as aboutSource } from "../../../data/home/about.js";

export interface AboutContent {
  eyebrow: string;
  /** Headline. Use "\n" to break it into lines. */
  title: string;
  description: string;
  primaryAction?: CallToAction;
  secondaryAction?: CallToAction;
  /** Shown next to the Director's Message button. */
  chairmanAction?: CallToAction;
  /** Words shown on the floating card over the image (one per line). */
  card: string[];
  /** Small caption under the image. */
  caption?: string;
  /** How many slanted parts the hero image splits into (3 or 4 works best). */
  panelCount: number;
}

// The copy is in src/data/home/.
export const aboutContent: AboutContent = aboutSource as AboutContent;
