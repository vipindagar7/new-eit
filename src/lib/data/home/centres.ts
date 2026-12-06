// Centres of Excellence section. The centres themselves live in data/centres/centres.ts.

import type { CallToAction } from "@/types";
import { centresSection as centresSectionSource } from "../../../data/home/sections/centres-section.js";
import { featuredCentreIds as featuredCentreIdsSource } from "../../../data/home/sections/featured-centre-ids.js";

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

export const centresSection: SlideshowSection = centresSectionSource;

/** Ids from data/centres/centres.ts, in display order. Empty = show all. */
export const featuredCentreIds: string[] = featuredCentreIdsSource;
