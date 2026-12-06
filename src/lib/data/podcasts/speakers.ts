// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { speakers as speakersSource } from "../../../data/podcasts/speakers.js";

export interface PodcastSpeaker {
  id: string;
  name: string;
  designation?: string;
  organisation?: string;
  photo?: ImageAsset;
}

export const speakers: PodcastSpeaker[] = speakersSource as PodcastSpeaker[];
