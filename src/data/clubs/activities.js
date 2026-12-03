// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: clubs.activities
// File: src/data/content/clubs/activities.json
/** @typedef {import("@/types/data/clubs/activities").ClubActivity} ClubActivity */

import { clubs as clubsData } from "../data.js";
/**
 * @type {ClubActivity[]}
 */
export const clubActivities = clubsData.activities;
