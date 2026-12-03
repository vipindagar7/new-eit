// Placements & Achievements section. Stories, statistics and recruiters live in data/placements/*.
/** @typedef {import("@/types/data/home/centres").SlideshowSection} SlideshowSection */
import homeSections from "../content/home/sections.json" with { type: "json" };

/**
 * @type {SlideshowSection & { secondaryAction: { label: string; href: string } }}
 */
export const placementsSection = homeSections.placementsSection;
/** Ids from data/placements/*, in display order. Empty = show all. */
/**
 * @type {string[]}
 */
export const featuredStatisticIds = homeSections.featuredStatisticIds;
/**
 * @type {string[]}
 */
export const featuredRecruiterIds = homeSections.featuredRecruiterIds;
