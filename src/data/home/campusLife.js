// Campus Life ("Beyond Classrooms") section.
/** @typedef {import("@/types/data/home/campusLife").CampusMoment} CampusMoment */

import { home as homeData } from "../data.js";
import homeSections from "../content/home/sections.json" with { type: "json" };
export const campusLifeSection = homeSections.campusLifeSection;
/** Photographs for the collage. The collage shows five at a time and rotates through the rest. */
/**
 * @type {CampusMoment[]}
 */
export const campusMoments = homeData.campusMoments;
