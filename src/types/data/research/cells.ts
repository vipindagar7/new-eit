// Types for @/data/research/cells (moved out of the data folder; the data itself is plain JS/JSON).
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
