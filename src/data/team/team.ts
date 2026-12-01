// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: team
//
// The Development Team page: name and role only.

import { team as teamData } from "../data.js";

export interface TeamMember {
  name: string;
  role: string;
}

export const teamPage = teamData.page as { eyebrow: string; title: string[] };
export const teamMembers: TeamMember[] = teamData.members as TeamMember[];
