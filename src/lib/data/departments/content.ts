// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
// Files: src/data/content/departments/<dept>.js (one per department, same fields — see _fields.js)
//
// What every department sub-page shows, keyed by department slug, then by the kind of section.
import { content as contentSource, messages as departmentMessages } from "./files";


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
  /** Overview from the institute brochure. */
  about: string | null;
  duration: string | null;
  semesters: string | null;
  highlights: string[] | null;
  careers: string | null;
  careerPoints?: string[];
  /** Empty list = the department runs no programme of its own (shown as nothing). */
  programmesOffered: string[] | null;
}

export const departmentContent = contentSource as unknown as Record<string, DepartmentContent>;

/**
 * Whether a department sub-page has anything to show. Sub-pages without data are left out of the sidebar, the
 * department page and the sitemap (and logged as missing). Sub-pages this list does not know (added in the CMS)
 * always count as having data.
 */
const SECTION_FIELDS: Record<string, (keyof DepartmentContent)[]> = {
  vision: ["vision"],
  peo: ["peo", "pos", "psos"],
  pos: ["peo", "pos", "psos"],
  faculty: ["faculty"],
  dqac: ["dqac"],
  labs: ["labs"],
  magazines: ["magazines"],
  newsletter: ["newsletter"],
  "teaching-learning-process": ["teachingLearning"],
  "innovation-in-teaching-learning": ["innovation"],
};

const filled = (v: unknown) => v != null && !(Array.isArray(v) && v.length === 0);

export function departmentSectionHasData(departmentSlug: string, sectionSlug: string): boolean {
  if (sectionSlug === "hod-message") {
    const m = departmentMessages.find((x) => x.departmentSlug === departmentSlug);
    return Boolean(m && m.message.length > 0);
  }
  const fields = SECTION_FIELDS[sectionSlug];
  const c = departmentContent[departmentSlug];
  if (!fields || !c) return true;
  return fields.some((f) => filled(c[f]));
}
