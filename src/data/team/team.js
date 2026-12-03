// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: team
//
// The Development Team page: name and role only.
/** @typedef {import("@/types/data/team/team").TeamMember} TeamMember */

import { team as teamData } from "../data.js";
/** @type {{ eyebrow: string; title: string[] }} */
export const teamPage = teamData.page;
/**
 * @type {TeamMember[]}
 */
export const teamMembers = teamData.members;
