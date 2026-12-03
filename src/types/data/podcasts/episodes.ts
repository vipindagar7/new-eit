// Types for @/data/podcasts/episodes (moved out of the data folder; the data itself is plain JS/JSON).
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
