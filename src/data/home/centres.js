// Centres of Excellence section. The centres themselves live in data/centres/centres.js.
/** @typedef {import("@/types/data/home/centres").SlideshowSection} SlideshowSection */
import homeSections from "../content/home/sections.json" with { type: "json" };

/**
 * @type {SlideshowSection}
 */
export const centresSection = homeSections.centresSection;
/** Ids from data/centres/centres.js, in display order. Empty = show all. */
/**
 * @type {string[]}
 */
export const featuredCentreIds = homeSections.featuredCentreIds;
