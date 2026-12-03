// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: podcasts.speakers
// File: src/data/content/podcasts/speakers.json
/** @typedef {import("@/types/data/podcasts/speakers").PodcastSpeaker} PodcastSpeaker */

import { podcasts as podcastsData } from "../data.js";
/**
 * @type {PodcastSpeaker[]}
 */
export const speakers = podcastsData.speakers;
