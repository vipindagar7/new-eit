// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: podcasts.episodes
// File: src/data/content/podcasts/episodes.js

import { podcasts as podcastsData } from "../data.js";
import type { ImageAsset } from "@/types";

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

export const episodes: PodcastEpisode[] = podcastsData.episodes as PodcastEpisode[];
