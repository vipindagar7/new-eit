// "Why EIT" section. Every point links to a page that already exists on the site,
// and none of them states a number or an achievement that has not been verified.
/** @typedef {import("@/types/data/home/whyEit").WhyEitPoint} WhyEitPoint */

import { home as homeData } from "../data.js";
import homeSections from "../content/home/sections.json" with { type: "json" };
export const whyEitSection = homeSections.whyEitSection;
// Cards are listed in src/data/data.js (home.whyEitPoints).
/**
 * @type {WhyEitPoint[]}
 */
export const whyEitPoints = homeData.whyEitPoints;
