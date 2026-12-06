// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { openings as openingsSource } from "../../../data/careers/openings.js";

export interface JobOpening {
  id: string;
  title: string;
  departmentSlug?: string;
  employmentType?: string;
  postedOn?: string;
  description?: string;
  applyUrl?: string;
}

export const jobOpenings: JobOpening[] = openingsSource as JobOpening[];
