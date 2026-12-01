// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.committees
// File: src/data/content/about/committees.js

import { about as aboutData } from "../data.js";
import type { CommitteeMember } from "@/types";

export type CommitteeSlug =
  | "iqac"
  | "grievance-redressal"
  | "internal-committee-women-cell"
  | "sc-st-cell"
  | "nba-naac"
  | "anti-ragging";

export interface Committee {
  slug: CommitteeSlug;
  name: string;
  description?: string;
  members: CommitteeMember[];
}

export const committees: Committee[] = aboutData.committees as Committee[];
