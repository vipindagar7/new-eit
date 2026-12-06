// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { CommitteeMember } from "@/types";
import { committees as committeesSource } from "../../../data/about/committees.js";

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

export const committees: Committee[] = committeesSource as Committee[];
