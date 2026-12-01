// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: clubs.clubs
// File: src/data/content/clubs/clubs.js

import { clubs as clubsData } from "../data.js";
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

export const clubs: Club[] = clubsData.clubs as Club[];

/** Intro for the clubs page (data.js clubs.intro). */
export const clubsIntro = (clubsData as unknown as { intro?: { lead: string; body: string; tagline: string } }).intro;
/** Club-specific upcoming initiatives (data.js clubs.upcoming). */
export const clubsUpcoming = ((clubsData as unknown as { upcoming?: { clubId: string; items: string }[] }).upcoming ?? []);
