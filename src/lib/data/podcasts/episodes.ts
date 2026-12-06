// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { episodes as episodesSource } from "../../../data/podcasts/episodes.js";

export interface PodcastEpisode {
  id: string;
  title: string;
  /** Ids from data/podcasts/speakers.ts. */
  speakerIds: string[];
  date?: string;
  duration?: string;
  summary?: string;
  cover?: ImageAsset;
  embedUrl?: string;
}

export const episodes: PodcastEpisode[] = episodesSource as PodcastEpisode[];
