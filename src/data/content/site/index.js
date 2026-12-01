// SITE: Institute-wide facts: name details, affiliations, contact details and social links. Contact details are left empty on purpose: fill in the real address, phone and email.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import { shortName } from "./short-name.js";
import { acronym } from "./acronym.js";
import { city } from "./city.js";
import { description } from "./description.js";
import { affiliations } from "./affiliations.js";
import { contact } from "./contact.js";
import { social } from "./social.js";

export const site = {
  shortName,
  acronym,
  city,
  description,
  affiliations,
  contact,
  social,
};
