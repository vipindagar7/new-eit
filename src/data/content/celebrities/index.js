// CELEBRITIES: Celebrities, chief guests, alumni and speakers.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import { celebrities as celebritiesList } from "./celebrities.js";
import { intro } from "./intro.js";
import { filming } from "./filming.js";

export const celebrities = {
  celebrities: celebritiesList,
  intro,
  filming,
};
