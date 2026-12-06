import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { shortName as shortNameSource } from "../../../data/site/short-name.js";
import { acronym as acronymSource } from "../../../data/site/acronym.js";
import { city as citySource } from "../../../data/site/city.js";
import { description as descriptionSource } from "../../../data/site/description.js";
import { affiliations as affiliationsSource } from "../../../data/site/affiliations.js";
import { contact as contactSource } from "../../../data/site/contact.js";

export interface SiteConfig {
  name: string;
  shortName: string;
  acronym: string;
  city: string;
  url: string;
  description: string;
  /** Recognition statements shown in the top bar and footer. */
  affiliations: string[];
  contact: { address: string; phone: string; email: string };
}

/**
 * Institute-level facts used by the layout, metadata and footer.
 * Anything left empty is simply not rendered — fill it in when confirmed.
 */
// Institute details are in src/data/site/. Name and URL come from the environment.
export const siteConfig: SiteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  shortName: shortNameSource,
  acronym: acronymSource,
  city: citySource,
  description: descriptionSource,
  affiliations: affiliationsSource,
  contact: contactSource,
};
