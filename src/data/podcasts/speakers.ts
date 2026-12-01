// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: podcasts.speakers
// File: src/data/content/podcasts/speakers.js

import { podcasts as podcastsData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface PodcastSpeaker {
  id: string;
  name: string;
  designation?: string;
  organisation?: string;
  photo?: ImageAsset;
}

export const speakers: PodcastSpeaker[] = podcastsData.speakers as PodcastSpeaker[];
