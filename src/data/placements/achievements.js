// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.achievements, placements.highestPerformers
// File: src/data/content/placements/achievements.json, src/data/content/placements/highest-performers.json
/** @typedef {import("@/types/data/placements/achievements").PlacementAchievement} PlacementAchievement */
/** @typedef {import("@/types/data/placements/achievements").HighestPerformer} HighestPerformer */

import { placements as placementsData } from "../data.js";
/**
 * @type {PlacementAchievement[]}
 */
export const placementAchievements = placementsData.achievements;
/**
 * @type {HighestPerformer[]}
 */
export const highestPerformers = placementsData.highestPerformers;
