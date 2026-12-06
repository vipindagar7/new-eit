// Helpers and types only. The data itself is in src/data/about/board-of-governors.js.

import type { ImageAsset } from "@/types";
import { boardOfGovernors as boardSource } from "../../../data/about/board-of-governors.js";

export interface BoardMember {
  id: string;
  name: string;
  /** Role on the Board: Chairman, Member Secretary, Member … */
  role: string;
  /** Position and organisation, e.g. "Director, Manas Hospital". */
  organisation?: string;
  photo?: ImageAsset;
}

export const boardOfGovernors: BoardMember[] = boardSource as BoardMember[];

/** Order on the page: Chairman first, then Member Secretary, then Members (as listed). */
const RANK: Record<string, number> = { chairman: 0, "chairperson": 0, "vice chairman": 1, "member secretary": 2 };
export const boardRank = (role: string) => RANK[role.trim().toLowerCase()] ?? 3;
