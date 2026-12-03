// Types for @/data/events/events (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface EitEvent {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  endDate?: string;
  venue?: string;
  summary?: string;
  status: "upcoming" | "past";
  image?: ImageAsset;
  departmentSlug?: string;
  /** Google Photos album of the event. */
  albumUrl?: string;
}
