// CLUBS: Clubs, professional societies and club activities.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import clubsList from "./clubs.json" with { type: "json" };
import societies from "./societies.json" with { type: "json" };
import activities from "./activities.json" with { type: "json" };
import intro from "./intro.json" with { type: "json" };
import upcoming from "./upcoming.json" with { type: "json" };

export const clubs = {
  clubs: clubsList,
  societies,
  activities,
  intro,
  upcoming,
};
