// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: pdd.division
// File: src/data/content/pdd/division.js
//
// The Professional Development Division (PDD), shown under Centres the way CDOD sits under Placements.

import { pdd as pddData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface PddDivision {
  name: string;
  shortName: string;
  intro: string;
  focus: { title: string; text: string }[];
  head: { name: string; designation: string; message: string[]; photo?: ImageAsset };
}

export const pddDivision: PddDivision = pddData.division as PddDivision;
