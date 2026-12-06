// Placements & Achievements section. Stories, statistics and recruiters live in data/placements/*.

import type { SlideshowSection } from "./centres";
import { placementsSection as placementsSectionSource } from "../../../data/home/sections/placements-section.js";
import { featuredStatisticIds as featuredStatisticIdsSource } from "../../../data/home/sections/featured-statistic-ids.js";
import { featuredRecruiterIds as featuredRecruiterIdsSource } from "../../../data/home/sections/featured-recruiter-ids.js";

export const placementsSection: SlideshowSection & { secondaryAction: { label: string; href: string } } = placementsSectionSource;

/** Ids from data/placements/*, in display order. Empty = show all. */
export const featuredStatisticIds: string[] = featuredStatisticIdsSource;
export const featuredRecruiterIds: string[] = featuredRecruiterIdsSource;
