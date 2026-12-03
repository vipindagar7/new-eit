// CELEBRITIES: Celebrities, chief guests, alumni and speakers.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import celebritiesList from "./celebrities.json" with { type: "json" };
import intro from "./intro.json" with { type: "json" };
import filming from "./filming.json" with { type: "json" };

export const celebrities = {
  celebrities: celebritiesList,
  intro,
  filming,
};
