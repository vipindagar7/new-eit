/** @typedef {import("@/types/data/site/site").SiteConfig} SiteConfig */

import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { site as siteData } from "../data.js";
/**
 * Institute-level facts used by the layout, metadata and footer.
 * Anything left empty is simply not rendered — fill it in when confirmed.
 */
// Institute details are in src/data/data.js (site). Name and URL come from the environment.
/**
 * @type {SiteConfig}
 */
export const siteConfig = {
    name: SITE_NAME,
    url: SITE_URL,
    shortName: siteData.shortName,
    acronym: siteData.acronym,
    city: siteData.city,
    description: siteData.description,
    affiliations: siteData.affiliations,
    contact: siteData.contact,
};
