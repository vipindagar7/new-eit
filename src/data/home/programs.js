// Programs section on the homepage. Program details live in data/programs/programs.js.
/** @typedef {import("@/types/data/home/programs").ProgramsSectionContent} ProgramsSectionContent */
import homeSections from "../content/home/sections.json" with { type: "json" };

/**
 * @type {ProgramsSectionContent}
 */
export const programsSection = homeSections.programsSection;
/** Program slugs from data/programs/programs.js, in display order. */
/**
 * @type {string[]}
 */
export const featuredProgramSlugs = homeSections.featuredProgramSlugs;
