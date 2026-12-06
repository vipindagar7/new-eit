// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { scholarships as scholarshipsSource } from "../../../data/admissions/scholarships.js";

export interface Scholarship {
  id: string;
  name: string;
  provider?: string;
  eligibility?: string;
  description?: string;
  href?: string;
}

export const scholarships: Scholarship[] = scholarshipsSource as Scholarship[];
