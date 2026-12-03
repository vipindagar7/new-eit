// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.fdp
// File: src/data/content/research/fdp.json
/** @typedef {import("@/types/data/research/fdp").FacultyDevelopmentProgram} FacultyDevelopmentProgram */

import { research as researchData } from "../data.js";
/**
 * @type {FacultyDevelopmentProgram[]}
 */
export const facultyDevelopmentPrograms = researchData.fdp;
