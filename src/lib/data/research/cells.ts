// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { CommitteeMember } from "@/types";
import { cells as cellsSource } from "../../../data/research/cells.js";

export type ResearchCellSlug = "iic" | "edc" | "ipr";

/** IIC, EDC and IPR cell pages. */
export interface ResearchCell {
  slug: ResearchCellSlug;
  name: string;
  about?: string;
  members: CommitteeMember[];
  /** Headed bullet lists: focus, functions, objectives. */
  sections?: { heading: string; items: string[] }[];
  documents?: { title: string; href: string }[];
  links?: { title: string; href: string }[];
}

export const researchCells: ResearchCell[] = cellsSource as ResearchCell[];
