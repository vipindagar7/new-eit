// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.activities
// File: src/data/content/placements/activities.json
/** @typedef {import("@/types/data/placements/activities").PlacementActivity} PlacementActivity */

import { placements as placementsData } from "../data.js";
/**
 * @type {PlacementActivity[]}
 */
export const placementActivities = placementsData.activities;
