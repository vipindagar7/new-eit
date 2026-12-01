// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.scholarships
// File: src/data/content/admissions/scholarships.js

import { admissions as admissionsData } from "../data.js";
export interface Scholarship {
  id: string;
  name: string;
  provider?: string;
  eligibility?: string;
  description?: string;
  href?: string;
}

export const scholarships: Scholarship[] = admissionsData.scholarships as Scholarship[];
