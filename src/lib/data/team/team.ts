// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
//
// The Development Team page: name and role only.
import { page as pageSource } from "../../../data/team/page.js";
import { members as membersSource } from "../../../data/team/members.js";


export interface TeamMember {
  name: string;
  role: string;
}

export const teamPage = pageSource as { eyebrow: string; title: string[] };
export const teamMembers: TeamMember[] = membersSource as TeamMember[];
