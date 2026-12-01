// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.entranceExams
// File: src/data/content/admissions/entrance-exams.js

/** e.g. IPU CET */
import { admissions as admissionsData } from "../data.js";
export interface EntranceExam {
  id: string;
  name: string;
  description?: string;
  href?: string;
}

export const entranceExams: EntranceExam[] = admissionsData.entranceExams as EntranceExam[];
