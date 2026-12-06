// Celebrity Corner section on the homepage. People live in data/celebrities/celebrities.ts.
import { celebritiesSection as celebritiesSectionSource } from "../../../data/home/sections/celebrities-section.js";
import { featuredCelebrityIds as featuredCelebrityIdsSource } from "../../../data/home/sections/featured-celebrity-ids.js";

export const celebritiesSection = celebritiesSectionSource;

/** Ids from data/celebrities/celebrities.ts, in display order. Empty = show all. */
export const featuredCelebrityIds: string[] = featuredCelebrityIdsSource;
