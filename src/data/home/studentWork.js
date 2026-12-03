// Student Work section. Projects live in data/students/projects.js.
/** @typedef {import("@/types/data/home/centres").SlideshowSection} SlideshowSection */
import homeSections from "../content/home/sections.json" with { type: "json" };

/**
 * @type {SlideshowSection}
 */
export const studentWorkSection = homeSections.studentWorkSection;
/** The best few projects shown on the home page (ids from data.js students.projects), in display order. Empty = show all. /student-work always lists every project. */
/**
 * @type {string[]}
 */
export const featuredProjectIds = homeSections.featuredProjectIds;
