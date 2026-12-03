// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.statistics
// File: src/data/content/placements/statistics.json
/** @typedef {import("@/types/data/placements/statistics").PlacementStatistic} PlacementStatistic */

import { placements as placementsData } from "../data.js";
/**
 * @type {PlacementStatistic[]}
 */
export const placementStatistics = placementsData.statistics;
