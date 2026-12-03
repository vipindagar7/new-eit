// Celebrity Corner section on the homepage. People live in data/celebrities/celebrities.js.
import homeSections from "../content/home/sections.json" with { type: "json" };
export const celebritiesSection = homeSections.celebritiesSection;
/** Ids from data/celebrities/celebrities.js, in display order. Empty = show all. */
/**
 * @type {string[]}
 */
export const featuredCelebrityIds = homeSections.featuredCelebrityIds;
