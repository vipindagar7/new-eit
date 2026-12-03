// Types for @/data/research/patents (moved out of the data folder; the data itself is plain JS/JSON).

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
