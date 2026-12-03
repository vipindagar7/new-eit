// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.successStories
// File: src/data/content/placements/success-stories.json
/** @typedef {import("@/types/data/placements/successStories").SuccessStory} SuccessStory */

import { placements as placementsData } from "../data.js";
/**
 * @type {SuccessStory[]}
 */
export const successStories = placementsData.successStories;
