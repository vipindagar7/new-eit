// Program catalogue. Add duration, eligibility, specialisations etc. only once verified by the institute.
/** @typedef {import("@/types/data/programs/programs").ProgramDetail} ProgramDetail */

import { programs as programsData } from "../data.js";
/**
 * @type {Record<ProgramDetail["level"], string>}
 */
export const programLevelLabel = {
    undergraduate: "Undergraduate",
    postgraduate: "Postgraduate",
};
// The catalogue is listed in src/data/data.js (programs.catalogue).
/**
 * @type {ProgramDetail[]}
 */
export const programs = programsData.catalogue;
