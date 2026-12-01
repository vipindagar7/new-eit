// About section shown right under the hero. Edit copy here — never inside components.
// Do not add statistics or claims that have not been verified by the institute.

import type { CallToAction } from "@/types";
import { home as homeData } from "../data.js";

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
  caption: string;
  /** How many slanted parts the hero image splits into (3 or 4 works best). */
  panelCount: number;
}

// The copy is in src/data/data.js (home.about).
export const aboutContent: AboutContent = homeData.about as AboutContent;
