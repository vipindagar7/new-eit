// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.mous
// File: src/data/content/placements/mous.json
/** @typedef {import("@/types").Mou} Mou */

import { placements as placementsData } from "../data.js";
/**
 * @type {Mou[]}
 */
export const placementMous = placementsData.mous;
