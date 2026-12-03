// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.recruiters
// File: src/data/content/placements/recruiters.json
/** @typedef {import("@/types/data/placements/recruiters").Recruiter} Recruiter */

import { placements as placementsData } from "../data.js";
/**
 * @type {Recruiter[]}
 */
export const recruiters = placementsData.recruiters;
