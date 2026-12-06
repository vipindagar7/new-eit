// Celebrity Corner: notable alumni, chief guests and speakers.
// Intentionally empty until real people (with their permission and photographs) are supplied.

import type { ImageAsset } from "@/types";
import { celebrities as celebritiesSource } from "../../../data/celebrities/celebrities.js";
import { intro as introSource } from "../../../data/celebrities/intro.js";
import { filming as filmingSource } from "../../../data/celebrities/filming.js";

const celebritiesData = { celebrities: celebritiesSource, intro: introSource, filming: filmingSource };

export interface Celebrity {
  id: string;
  name: string;
  /** One line under the name, e.g. "Alumnus, Class of 2015" or "Chief Guest, Annual Fest". */
  role: string;
  /** Small label, e.g. "Alumni", "Chief Guest", "Speaker". */
  category?: string;
  /** Longer text shown when the card is expanded. */
  bio?: string;
  /** Close-up portrait, face centred. TODO: see assets.md for size and path. */
  photo?: ImageAsset;
  /** When they visited, "YYYY-MM-DD". */
  visitDate?: string;
  /** Optional link, e.g. to the event or interview page. */
  href?: string;
}

export const celebrities: Celebrity[] = celebritiesSource as Celebrity[];

/** Intro line and the "Filming at Echelon" block (src/data/celebrities/ / celebrities.filming). */
export const celebritiesIntro = (celebritiesData as unknown as { intro?: string }).intro;
export const filmingAtEchelon = (celebritiesData as unknown as { filming?: { title: string; intro: string; productions: string[]; houses: string; ads: string } }).filming;
