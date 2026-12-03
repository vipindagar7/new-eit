// SITE: Institute-wide facts: name details, affiliations, contact details and social links. Contact details are left empty on purpose: fill in the real address, phone and email.
// Each key of this area lives in its own file next to this one; this index puts them back together.

import shortName from "./short-name.json" with { type: "json" };
import acronym from "./acronym.json" with { type: "json" };
import city from "./city.json" with { type: "json" };
import description from "./description.json" with { type: "json" };
import affiliations from "./affiliations.json" with { type: "json" };
import contact from "./contact.json" with { type: "json" };
import social from "./social.json" with { type: "json" };

export const site = {
  shortName,
  acronym,
  city,
  description,
  affiliations,
  contact,
  social,
};
