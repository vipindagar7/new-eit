// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.antiRagging
// File: src/data/content/campus/anti-ragging.json
/** @typedef {import("@/types/data/placements/policy").PolicySection} PolicySection */

import { campus as campusData } from "../data.js";
/**
 * @type {PolicySection[]}
 */
export const antiRaggingPolicy = campusData.antiRagging;
