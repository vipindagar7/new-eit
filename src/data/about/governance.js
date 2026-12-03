// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.governingBody
// File: src/data/content/about/governing-body.json
/** @typedef {import("@/types/data/about/governance").GoverningBodyMember} GoverningBodyMember */

import { about as aboutData } from "../data.js";
/**
 * @type {GoverningBodyMember[]}
 */
export const governingBody = aboutData.governingBody;
