// CLUBS: Clubs, professional societies and club activities.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import { clubs as clubsList } from "./clubs.js";
import { societies } from "./societies.js";
import { activities } from "./activities.js";
import { intro } from "./intro.js";
import { upcoming } from "./upcoming.js";

export const clubs = {
  clubs: clubsList,
  societies,
  activities,
  intro,
  upcoming,
};
