// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.approvals
// File: src/data/content/about/approvals.json
/** @typedef {import("@/types/data/about/approvals").Approval} Approval */

import { about as aboutData } from "../data.js";
/**
 * @type {Approval[]}
 */
export const approvals = aboutData.approvals;
