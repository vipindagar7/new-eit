// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { events as eventsSource } from "../../../data/events/events.js";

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

export const events: EitEvent[] = eventsSource as EitEvent[];
