// "Why EIT" section. Every point links to a page that already exists on the site,
// and none of them states a number or an achievement that has not been verified.

import { home as homeData } from "../data.js";
import type { CallToAction } from "@/types";

export interface WhyEitPoint {
  id: string;
  title: string;
  body: string;
  href: string;
  /** Pastel accent (hex) from the EIT palette. */
  accent: string;
}

export const whyEitSection = {
  eyebrow: "Why EIT",
  title: ["Reasons to", "choose EIT"],
  description: "What you can rely on when you study here, and where to read more about each of them.",
  action: { label: "About EIT", href: "/about" } as CallToAction,
};

// Cards are listed in src/data/data.js (home.whyEitPoints).
export const whyEitPoints: WhyEitPoint[] = homeData.whyEitPoints as WhyEitPoint[];