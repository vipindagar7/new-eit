// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
//
// The Professional Development Division (PDD), shown under Centres the way CDOD sits under Placements.

import type { ImageAsset } from "@/types";
import { division as divisionSource } from "../../../data/pdd/division.js";

export interface PddDivision {
  name: string;
  shortName: string;
  intro: string;
  focus: { title: string; text: string }[];
  head: { name: string; designation: string; message: string[]; photo?: ImageAsset };
}

export const pddDivision: PddDivision = divisionSource as PddDivision;
