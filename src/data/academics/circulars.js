// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: academics.circulars
// File: src/data/content/academics/circulars.json
/** @typedef {import("@/types/data/academics/circulars").Circular} Circular */

import { academics as academicsData } from "../data.js";
/**
 * @type {Circular[]}
 */
export const circulars = academicsData.circulars;
