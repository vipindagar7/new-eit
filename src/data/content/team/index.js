// TEAM: the Development Team page (/development-team). Name and role only.
// To add someone, add one more line here: { name: "Full Name", role: "Their role" }.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import page from "./page.json" with { type: "json" };
import members from "./members.json" with { type: "json" };

export const team = {
  page,
  members,
};
