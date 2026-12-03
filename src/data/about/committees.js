// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.committees
// File: src/data/content/about/committees.json
/** @typedef {import("@/types/data/about/committees").Committee} Committee */

import { about as aboutData } from "../data.js";
/**
 * @type {Committee[]}
 */
export const committees = aboutData.committees;
