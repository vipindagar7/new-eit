// Types for @/data/home/whyEit (moved out of the data folder; the data itself is plain JS/JSON).

export interface WhyEitPoint {
  id: string;
  title: string;
  body: string;
  href: string;
  /** Pastel accent (hex) from the EIT palette. */
  accent: string;
}
