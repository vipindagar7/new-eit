// Podcasts & Talks section. Episodes and speakers live in data/podcasts/*.
/** @typedef {import("@/types/data/home/centres").SlideshowSection} SlideshowSection */
import homeSections from "../content/home/sections.json" with { type: "json" };

/**
 * @type {SlideshowSection}
 */
export const podcastsSection = homeSections.podcastsSection;
/** Ids from data/podcasts/episodes.js, in display order. Empty = show all. */
/**
 * @type {string[]}
 */
export const featuredEpisodeIds = homeSections.featuredEpisodeIds;
