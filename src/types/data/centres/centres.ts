// Types for @/data/centres/centres (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset, VideoAsset } from "@/types";

/** One block of a lab section: a paragraph (`p`, with **bold** markers), a bullet list (`ul`), a sub-heading (`h`) or external links. */
export type LabBlock = { p: string } | { ul: string[] } | { h: string } | { links: { title: string; href: string }[] };

export interface LabSection {
  id: string;
  title: string;
  /** Short label for the page's side navigation. */
  nav: string;
  /** "program" marks the lab's flagship training programme. */
  kind?: "program";
  blocks?: LabBlock[];
  groups?: { title: string; items: string[] }[];
}

export interface Centre {
  id: string;
  /** Address of the centre's own page: /centres/<slug>. */
  slug?: string;
  tagline?: string;
  /** A training domain id (see data.js: training.domains). */
  domain?: string;
  /** Shown in the home page's Magnificent 07. */
  featured?: boolean;
  name: string;
  summary?: string;
  description?: string;
  /** Where the "Explore" link goes. */
  href?: string;
  /** Pastel accent (hex) from the EIT palette. */
  accent?: string;
  image?: ImageAsset;
  video?: VideoAsset;
  /** Industry partner shown as the lab badge, e.g. "Apple". */
  partner?: string;
  /** Logo path under /public (cut from the brochure). */
  logo?: string;
  /** No details yet. */
  comingSoon?: boolean;
  vision?: string;
  closing?: string;
  sections?: LabSection[];
}
