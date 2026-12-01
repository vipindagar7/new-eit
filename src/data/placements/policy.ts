// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.policy
// File: src/data/content/placements/policy.js

import { placements as placementsData } from "../data.js";
export interface PolicySection {
  heading: string;
  /** One string per paragraph. */
  body: string[];
}

export const placementPolicy: PolicySection[] = placementsData.policy as PolicySection[];
