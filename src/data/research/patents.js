// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.patents
// File: src/data/content/research/patents.json
/** @typedef {import("@/types/data/research/patents").Patent} Patent */

import { research as researchData } from "../data.js";
/**
 * @type {Patent[]}
 */
export const patents = researchData.patents;
