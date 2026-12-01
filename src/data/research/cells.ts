// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.cells
// File: src/data/content/research/cells.js

import { research as researchData } from "../data.js";
import type { CommitteeMember } from "@/types";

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

export const researchCells: ResearchCell[] = researchData.cells as ResearchCell[];
