// Types for @/data/clubs/clubs (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface Club {
  id: string;
  name: string;
  summary?: string;
  logo?: ImageAsset;
  coordinators?: string[];
  href?: string;
  photo?: ImageAsset;
  foundedOn?: string;
  /** e.g. "Serve with Heart". */
  tagline?: string;
  subSocieties?: { name: string; tagline: string }[];
  achievements?: string[];
  /** URL slug for /clubs/<slug>. */
  slug?: string;
  /** Faculty coordinator / club head, with the message shown at the top of the club's page. */
  head?: { name: string; designation: string; message: string[]; photo?: ImageAsset };
}
