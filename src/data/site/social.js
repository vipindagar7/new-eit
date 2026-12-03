/** @typedef {import("@/types/data/site/social").SocialPlatform} SocialPlatform */
/** @typedef {import("@/types/data/site/social").SocialLink} SocialLink */

/**
 * EIT's social profiles. Fill in the real URLs; an empty list hides every social icon on the site
 * (the side rail, the footer and the menu). Nothing here is guessed.
 */
import { site as siteData } from "../data.js";
/**
 * @type {Record<SocialPlatform, string>}
 */
export const socialLabels = {
    facebook: "Facebook",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    x: "X",
};
// Example: { platform: "instagram", href: "https://www.instagram.com/your-handle" }
/**
 * @type {SocialLink[]}
 */
export const socialLinks = siteData.social;
