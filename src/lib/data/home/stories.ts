// "Stories That Inspire" (Voices of EIT) section. Quotes live in data/students/testimonials.ts.
import { storiesSection as storiesSectionSource } from "../../../data/home/sections/stories-section.js";
import { featuredStoryIds as featuredStoryIdsSource } from "../../../data/home/sections/featured-story-ids.js";

export const storiesSection = storiesSectionSource;

/** Ids from data/students/testimonials.ts, in display order. Empty = show all. */
export const featuredStoryIds: string[] = featuredStoryIdsSource;
