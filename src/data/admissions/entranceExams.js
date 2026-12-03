// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.entranceExams
// File: src/data/content/admissions/entrance-exams.json
/** @typedef {import("@/types/data/admissions/entranceExams").EntranceExam} EntranceExam */

/** e.g. IPU CET */
import { admissions as admissionsData } from "../data.js";
/**
 * @type {EntranceExam[]}
 */
export const entranceExams = admissionsData.entranceExams;
