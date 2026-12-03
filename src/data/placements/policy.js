// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.policy
// File: src/data/content/placements/policy.json
/** @typedef {import("@/types/data/placements/policy").PolicySection} PolicySection */

import { placements as placementsData } from "../data.js";
/**
 * @type {PolicySection[]}
 */
export const placementPolicy = placementsData.policy;
