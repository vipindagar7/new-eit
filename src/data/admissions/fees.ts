// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.fees
// File: src/data/content/admissions/fees.js

import { admissions as admissionsData } from "../data.js";
export interface FeeLine {
  label: string;
  amount?: string;
}

export interface FeeStructure {
  id: string;
  programSlug: string;
  academicYear: string;
  lines: FeeLine[];
}

export const feeStructures: FeeStructure[] = admissionsData.fees as FeeStructure[];
