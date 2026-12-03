// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: centres.centres
// File: src/data/content/centres/centres.json
/** @typedef {import("@/types/data/centres/centres").Centre} Centre */

import { centres as centresData } from "../data.js";
/**
 * @type {Centre[]}
 */
export const centres = centresData.centres;
