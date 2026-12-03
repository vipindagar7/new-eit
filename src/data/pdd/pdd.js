// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: pdd.division
// File: src/data/content/pdd/division.json
//
// The Professional Development Division (PDD), shown under Centres the way CDOD sits under Placements.
/** @typedef {import("@/types/data/pdd/pdd").PddDivision} PddDivision */

import { pdd as pddData } from "../data.js";
/**
 * @type {PddDivision}
 */
export const pddDivision = pddData.division;
