// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { patents as patentsSource } from "../../../data/research/patents.js";

export interface Patent {
  id: string;
  title: string;
  inventors: string[];
  status?: string;
  applicationNumber?: string;
  year?: number;
  country?: string;
  /** ISO dates (YYYY-MM-DD). */
  filedOn?: string;
  publishedOn?: string;
  grantedOn?: string;
}

export const patents: Patent[] = patentsSource as Patent[];
