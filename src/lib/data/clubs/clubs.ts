// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { clubs as clubsSource } from "../../../data/clubs/clubs.js";
import { intro as introSource } from "../../../data/clubs/intro.js";
import { upcoming as upcomingSource } from "../../../data/clubs/upcoming.js";

const clubsData = { clubs: clubsSource, intro: introSource, upcoming: upcomingSource };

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

export const clubs: Club[] = clubsSource as Club[];

/** Intro for the clubs page (src/data/clubs/. */
export const clubsIntro = (clubsData as unknown as { intro?: { lead: string; body: string; tagline: string } }).intro;
/** Club-specific upcoming initiatives (src/data/clubs/. */
export const clubsUpcoming = ((clubsData as unknown as { upcoming?: { clubId: string; items: string }[] }).upcoming ?? []);
