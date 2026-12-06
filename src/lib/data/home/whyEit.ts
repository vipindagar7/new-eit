// "Why EIT" section. Every point links to a page that already exists on the site,
// and none of them states a number or an achievement that has not been verified.

import type { CallToAction } from "@/types";
import { whyEitPoints as whyEitPointsSource } from "../../../data/home/why-eit-points.js";
import { whyEitSection as whyEitSectionSource } from "../../../data/home/sections/why-eit-section.js";

export interface WhyEitPoint {
  id: string;
  title: string;
  body: string;
  href: string;
  /** Pastel accent (hex) from the EIT palette. */
  accent: string;
}

export const whyEitSection = whyEitSectionSource;

// Cards are listed in src/data/home/.
export const whyEitPoints: WhyEitPoint[] = whyEitPointsSource as WhyEitPoint[];