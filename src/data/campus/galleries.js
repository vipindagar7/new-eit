// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.galleries
// File: src/data/content/campus/galleries.json
/** @typedef {import("@/types/data/campus/galleries").Gallery} Gallery */

import { campus as campusData } from "../data.js";
/**
 * @type {Gallery[]}
 */
export const galleries = campusData.galleries;
