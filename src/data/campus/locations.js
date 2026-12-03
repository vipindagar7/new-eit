// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.locations
// File: src/data/content/campus/locations.json
/** @typedef {import("@/types/data/campus/locations").CampusLocation} CampusLocation */

import { campus as campusData } from "../data.js";
/**
 * @type {CampusLocation[]}
 */
export const locations = campusData.locations;
