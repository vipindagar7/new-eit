// Types for @/data/placements/policy (moved out of the data folder; the data itself is plain JS/JSON).

export interface PolicySection {
  heading: string;
  /** One string per paragraph. */
  body: string[];
}
