// PROGRAMS: Programs: the catalogue (cards) and the detail for each program page.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import catalogue from "./catalogue.json" with { type: "json" };
import details from "./details.json" with { type: "json" };

export const programs = {
  catalogue,
  details,
};
