// Clubs & Activities section. Clubs live in data/clubs/clubs.ts.

import type { CallToAction } from "@/types";
import { clubsSection as clubsSectionSource } from "../../../data/home/sections/clubs-section.js";
import { featuredClubIds as featuredClubIdsSource } from "../../../data/home/sections/featured-club-ids.js";

export const clubsSection = clubsSectionSource;

/** Ids from data/clubs/clubs.ts, in display order. Empty = show all. */
export const featuredClubIds: string[] = featuredClubIdsSource;
