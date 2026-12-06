// Events & Notifications section. Events and notices live in data/events/*.

import type { CallToAction } from "@/types";
import { eventsSection as eventsSectionSource } from "../../../data/home/sections/events-section.js";
import { featuredEventIds as featuredEventIdsSource } from "../../../data/home/sections/featured-event-ids.js";

export const eventsSection = eventsSectionSource;

/** Ids from data/events/events.ts, in display order. Empty = show all upcoming. */
export const featuredEventIds: string[] = featuredEventIdsSource;
