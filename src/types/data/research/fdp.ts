// Types for @/data/research/fdp (moved out of the data folder; the data itself is plain JS/JSON).

export interface FacultyDevelopmentProgram {
  id: string;
  title: string;
  date?: string;
  organiser?: string;
  description?: string;
  /** External web link (training academy site, registration page). */
  url?: string;
}
