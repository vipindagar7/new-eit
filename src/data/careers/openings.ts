// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: careers.openings
// File: src/data/content/careers/openings.js

import { careers as careersData } from "../data.js";
export interface JobOpening {
  id: string;
  title: string;
  departmentSlug?: string;
  employmentType?: string;
  postedOn?: string;
  description?: string;
  applyUrl?: string;
}

export const jobOpenings: JobOpening[] = careersData.openings as JobOpening[];
