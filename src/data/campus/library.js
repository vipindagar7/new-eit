// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.library
// File: src/data/content/campus/library.json
/** @typedef {import("@/types/data/campus/library").LibraryResource} LibraryResource */

import { campus as campusData } from "../data.js";
/**
 * @type {LibraryResource[]}
 */
export const libraryResources = campusData.library;
/** Campus life intro, chairman's quote, student societies and Star Night (data.js campus.intro). */
export const campusIntro = campusData.intro;
