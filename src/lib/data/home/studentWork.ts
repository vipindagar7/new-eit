// Student Work section. Projects live in data/students/projects.ts.

import type { SlideshowSection } from "./centres";
import { studentWorkSection as studentWorkSectionSource } from "../../../data/home/sections/student-work-section.js";
import { featuredProjectIds as featuredProjectIdsSource } from "../../../data/home/sections/featured-project-ids.js";

export const studentWorkSection: SlideshowSection = studentWorkSectionSource;

/** The best few projects shown on the home page (ids from src/data/students/, in display order. Empty = show all. /student-work always lists every project. */
export const featuredProjectIds: string[] = featuredProjectIdsSource;
