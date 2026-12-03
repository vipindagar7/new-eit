// ALUMNI
// Each key of this area lives in its own file next to this one; this index puts them back together.

import records from "./records.json" with { type: "json" };
import summary from "./summary.json" with { type: "json" };
import spotlight from "./spotlight.json" with { type: "json" };
import throughTheYears from "./through-the-years.json" with { type: "json" };

export const alumni = {
  records,
  summary,
  spotlight,
  throughTheYears,
};
