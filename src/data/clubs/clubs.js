// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: clubs.clubs
// File: src/data/content/clubs/clubs.json
/** @typedef {import("@/types/data/clubs/clubs").Club} Club */

import { clubs as clubsData } from "../data.js";
/**
 * @type {Club[]}
 */
export const clubs = clubsData.clubs;
/** Intro for the clubs page (data.js clubs.intro). */
export const clubsIntro = clubsData.intro;
/** Club-specific upcoming initiatives (data.js clubs.upcoming). */
export const clubsUpcoming = (clubsData.upcoming ?? []);
