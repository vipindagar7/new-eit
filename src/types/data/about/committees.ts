// Types for @/data/about/committees (moved out of the data folder; the data itself is plain JS/JSON).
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
