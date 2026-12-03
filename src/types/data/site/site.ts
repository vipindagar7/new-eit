// Types for @/data/site/site (moved out of the data folder; the data itself is plain JS/JSON).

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
