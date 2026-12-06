// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { policy as policySource } from "../../../data/placements/policy.js";

export interface PolicySection {
  heading: string;
  /** One string per paragraph. */
  body: string[];
}

export const placementPolicy: PolicySection[] = policySource as PolicySection[];
