// Podcasts & Talks section. Episodes and speakers live in data/podcasts/*.

import type { SlideshowSection } from "./centres";
import { podcastsSection as podcastsSectionSource } from "../../../data/home/sections/podcasts-section.js";
import { featuredEpisodeIds as featuredEpisodeIdsSource } from "../../../data/home/sections/featured-episode-ids.js";

export const podcastsSection: SlideshowSection = podcastsSectionSource;

/** Ids from data/podcasts/episodes.ts, in display order. Empty = show all. */
export const featuredEpisodeIds: string[] = featuredEpisodeIdsSource;
