// Types for @/data/departments/content (moved out of the data folder; the data itself is plain JS/JSON).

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
