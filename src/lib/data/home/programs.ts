// Programs section on the homepage. Program details live in data/programs/programs.ts.

import type { CallToAction } from "@/types";
import { programsSection as programsSectionSource } from "../../../data/home/sections/programs-section.js";
import { featuredProgramSlugs as featuredProgramSlugsSource } from "../../../data/home/sections/featured-program-slugs.js";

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

export const programsSection: ProgramsSectionContent = programsSectionSource;

/** Program slugs from data/programs/programs.ts, in display order. */
export const featuredProgramSlugs: string[] = featuredProgramSlugsSource;
