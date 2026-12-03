// Types for @/data/site/footer (moved out of the data folder; the data itself is plain JS/JSON).
import type { NavLink } from "@/types";

export interface FooterColumn {
  title: string;
  links: NavLink[];
}
