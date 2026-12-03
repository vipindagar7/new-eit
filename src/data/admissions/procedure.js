// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.procedure
// File: src/data/content/admissions/procedure.json
/** @typedef {import("@/types/data/admissions/procedure").AdmissionStep} AdmissionStep */

import { admissions as admissionsData } from "../data.js";
/**
 * @type {AdmissionStep[]}
 */
export const admissionProcedure = admissionsData.procedure;
