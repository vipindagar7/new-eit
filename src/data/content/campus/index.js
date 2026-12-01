// CAMPUS: Campus life: facilities, locations, photo galleries, library and the anti-ragging policy.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import { facilities } from "./facilities.js";
import { locations } from "./locations.js";
import { galleries } from "./galleries.js";
import { library } from "./library.js";
import { antiRagging } from "./anti-ragging.js";
import { intro } from "./intro.js";

export const campus = {
  facilities,
  locations,
  galleries,
  library,
  antiRagging,
  intro,
};
