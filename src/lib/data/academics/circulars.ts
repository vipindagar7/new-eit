// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { circulars as circularsSource } from "../../../data/academics/circulars.js";

export interface Circular {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  documentId?: string;
  href?: string;
}

export const circulars: Circular[] = circularsSource as Circular[];
