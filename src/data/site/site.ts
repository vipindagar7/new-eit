import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { site as siteData } from "../data.js";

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
// Institute details are in src/data/data.js (site). Name and URL come from the environment.
export const siteConfig: SiteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  shortName: siteData.shortName,
  acronym: siteData.acronym,
  city: siteData.city,
  description: siteData.description,
  affiliations: siteData.affiliations,
  contact: siteData.contact,
};
