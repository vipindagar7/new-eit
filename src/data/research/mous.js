// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.mous
// File: src/data/content/research/mous.json
/** @typedef {import("@/types").Mou} Mou */

import { research as researchData } from "../data.js";
/**
 * @type {Mou[]}
 */
export const researchMous = researchData.mous;
