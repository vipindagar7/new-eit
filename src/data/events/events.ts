// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: events.events
// File: src/data/content/events/events.js

import { events as eventsData } from "../data.js";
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
}

export const events: EitEvent[] = eventsData.events as EitEvent[];
