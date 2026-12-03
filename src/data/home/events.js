// Events & Notifications section. Events and notices live in data/events/*.
import homeSections from "../content/home/sections.json" with { type: "json" };
export const eventsSection = homeSections.eventsSection;
/** Ids from data/events/events.js, in display order. Empty = show all upcoming. */
/**
 * @type {string[]}
 */
export const featuredEventIds = homeSections.featuredEventIds;
