// Types for @/data/podcasts/speakers (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface PodcastSpeaker {
  id: string;
  name: string;
  designation?: string;
  organisation?: string;
  photo?: ImageAsset;
}
