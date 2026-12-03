// CAMPUS: Campus life: facilities, locations, photo galleries, library and the anti-ragging policy.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import facilities from "./facilities.json" with { type: "json" };
import locations from "./locations.json" with { type: "json" };
import galleries from "./galleries.json" with { type: "json" };
import library from "./library.json" with { type: "json" };
import antiRagging from "./anti-ragging.json" with { type: "json" };
import intro from "./intro.json" with { type: "json" };

export const campus = {
  facilities,
  locations,
  galleries,
  library,
  antiRagging,
  intro,
};
