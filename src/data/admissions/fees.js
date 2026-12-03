// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.fees
// File: src/data/content/admissions/fees.json
/** @typedef {import("@/types/data/admissions/fees").FeeStructure} FeeStructure */

import { admissions as admissionsData } from "../data.js";
/**
 * @type {FeeStructure[]}
 */
export const feeStructures = admissionsData.fees;
