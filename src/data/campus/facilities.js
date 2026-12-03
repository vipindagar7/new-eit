// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.facilities
// File: src/data/content/campus/facilities.json
/** @typedef {import("@/types/data/campus/facilities").Facility} Facility */

import { campus as campusData } from "../data.js";
/**
 * @type {Facility[]}
 */
export const facilities = campusData.facilities;
