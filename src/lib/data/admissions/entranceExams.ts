// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { entranceExams as entranceExamsSource } from "../../../data/admissions/entrance-exams.js";

/** e.g. IPU CET */
export interface EntranceExam {
  id: string;
  name: string;
  description?: string;
  href?: string;
}

export const entranceExams: EntranceExam[] = entranceExamsSource as EntranceExam[];
