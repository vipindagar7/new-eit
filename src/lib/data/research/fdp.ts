// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { fdp as fdpSource } from "../../../data/research/fdp.js";

export interface FacultyDevelopmentProgram {
  id: string;
  title: string;
  date?: string;
  organiser?: string;
  description?: string;
  /** External web link (training academy site, registration page). */
  url?: string;
}

export const facultyDevelopmentPrograms: FacultyDevelopmentProgram[] = fdpSource as FacultyDevelopmentProgram[];
