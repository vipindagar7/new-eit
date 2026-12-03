// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: careers.openings
// File: src/data/content/careers/openings.json
/** @typedef {import("@/types/data/careers/openings").JobOpening} JobOpening */

import { careers as careersData } from "../data.js";
/**
 * @type {JobOpening[]}
 */
export const jobOpenings = careersData.openings;
