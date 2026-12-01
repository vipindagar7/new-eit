// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: admissions.policies
// File: src/data/content/admissions/policies.js

import { admissions as admissionsData } from "../data.js";
import type { PolicySection } from "../placements/policy";

export interface AdmissionPolicy {
  slug: "refund-policy" | "fee-reimbursement";
  title: string;
  sections: PolicySection[];
}

export const admissionPolicies: AdmissionPolicy[] = admissionsData.policies as AdmissionPolicy[];
