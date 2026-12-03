// Types for @/data/pdd/pdd (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface PddDivision {
  name: string;
  shortName: string;
  intro: string;
  focus: { title: string; text: string }[];
  head: { name: string; designation: string; message: string[]; photo?: ImageAsset };
}
