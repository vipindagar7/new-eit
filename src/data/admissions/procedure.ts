// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.procedure
// File: src/data/content/admissions/procedure.js

import { admissions as admissionsData } from "../data.js";
export interface AdmissionStep {
  id: string;
  title: string;
  description: string;
}

export const admissionProcedure: AdmissionStep[] = admissionsData.procedure as AdmissionStep[];
