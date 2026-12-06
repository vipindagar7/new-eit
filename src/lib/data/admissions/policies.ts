// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { PolicySection } from "../placements/policy";
import { policies as policiesSource } from "../../../data/admissions/policies.js";

export interface AdmissionPolicy {
  slug: "refund-policy" | "fee-reimbursement";
  title: string;
  sections: PolicySection[];
}

export const admissionPolicies: AdmissionPolicy[] = policiesSource as AdmissionPolicy[];
