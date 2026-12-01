// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: departments.content
// Files: src/data/content/departments/<dept>.js (one per department, same fields — see _fields.js)
//
// What every department sub-page shows, keyed by department slug, then by the kind of section.

import { departments as departmentsData } from "../data.js";

export interface Issue {
  id: string;
  title: string;
  issue: string;
  summary?: string;
  /** Path of the PDF under /public (for example "/files/cse-newsletter-q1.pdf"). Leave out until the file exists. */
  file?: string;
}

/** Every department has every field. null = not available yet (the page says so). */
export interface DepartmentContent {
  vision: { vision: string; mission: string[] } | null;
  peo: string[] | null;
  pos: string[] | null;
  /** Program Specific Outcomes, shown with the PEOs and POs. */
  psos: string[] | null;
  /** Academic session the faculty list is for, e.g. "2026-27". */
  facultySession?: string;
  faculty: { name: string; designation: string; qualification?: string; specialisation?: string }[] | null;
  dqac: { intro: string; members: { name: string; role: string }[]; activities: string[] } | null;
  labs: { name: string; description?: string; equipment: string[] }[] | null;
  magazines: Issue[] | null;
  newsletter: Issue[] | null;
  teachingLearning: { intro: string; points: { title: string; text: string }[] } | null;
  innovation: { intro: string; points: { title: string; text: string }[] } | null;
  placement: { intro: string; stats: { label: string; value: string }[]; table?: { columns: string[]; rows: string[][] }; note?: string } | null;
}

export const departmentContent = departmentsData.content as Record<string, DepartmentContent>;
