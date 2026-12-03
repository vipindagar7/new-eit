// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.whyEit
// File: src/data/content/about/why-eit.json
//
// The full list of reasons shown on the Why EIT page. (The six on the home page are separate: home.whyEitPoints.)
/** @typedef {import("@/types/data/home/whyEit").WhyEitPoint} WhyEitPoint */

import { about as aboutData } from "../data.js";
/**
 * @type {WhyEitPoint[]}
 */
export const allWhyEitPoints = aboutData.whyEit;
