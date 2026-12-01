// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.fdp
// File: src/data/content/research/fdp.js

import { research as researchData } from "../data.js";
export interface FacultyDevelopmentProgram {
  id: string;
  title: string;
  date?: string;
  organiser?: string;
  description?: string;
  /** External web link (training academy site, registration page). */
  url?: string;
}

export const facultyDevelopmentPrograms: FacultyDevelopmentProgram[] = researchData.fdp as FacultyDevelopmentProgram[];
