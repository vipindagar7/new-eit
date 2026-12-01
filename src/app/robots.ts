import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/constants";
import { getSiteSettings } from "@/lib/site-data";

/** Blocks everything until launch. After that, allows the site and adds any extra rules written in SEO settings (lines like "Disallow: /private/"). */
export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!ALLOW_INDEXING) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const settings = await getSiteSettings();
  const extra = (settings.robotsExtra ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^disallow:\s*/i, ""))
    .filter((l) => l.startsWith("/"));
  return {
    rules: { userAgent: "*", allow: "/", ...(extra.length ? { disallow: extra } : {}) },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
