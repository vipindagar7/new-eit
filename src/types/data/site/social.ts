// Types for @/data/site/social (moved out of the data folder; the data itself is plain JS/JSON).

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "youtube" | "x";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
}
