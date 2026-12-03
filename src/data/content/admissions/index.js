// ADMISSIONS: Admissions pages.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import procedure from "./procedure.json" with { type: "json" };
import checklist from "./checklist.json" with { type: "json" };
import entranceExams from "./entrance-exams.json" with { type: "json" };
import fees from "./fees.json" with { type: "json" };
import policies from "./policies.json" with { type: "json" };
import scholarships from "./scholarships.json" with { type: "json" };

export const admissions = {
  procedure,
  checklist,
  entranceExams,
  fees,
  policies,
  scholarships,
};
