// Types for @/data/admissions/policies (moved out of the data folder; the data itself is plain JS/JSON).
import type { PolicySection } from "@/types/data/placements/policy";

export interface AdmissionPolicy {
  slug: "refund-policy" | "fee-reimbursement";
  title: string;
  sections: PolicySection[];
}
