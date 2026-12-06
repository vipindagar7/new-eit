/**
 * Page metadata with the CMS's per-page SEO settings laid over the page's own defaults.
 * A page with no SEO row (or no CMS) gets exactly the metadata its route entry already gave it.
 */
import type { Metadata } from "next";
import { hasRoute } from "@/lib/data/site/routes";
import { getCmsSeoSettings } from "./content";
import { getRouteMetadata } from "./metadata";

export async function getSeoMetadata(path: string, fallback?: Metadata): Promise<Metadata> {
  const base: Metadata = fallback ?? (hasRoute(path) ? getRouteMetadata(path) : {});
  const seo = await getCmsSeoSettings(path);
  if (!seo) return base;

  const meta: Metadata = { ...base };
  if (seo.metaTitle) meta.title = path === "/" ? { absolute: seo.metaTitle } : seo.metaTitle;
  if (seo.metaDescription) meta.description = seo.metaDescription;
  if (seo.canonical) meta.alternates = { ...base.alternates, canonical: seo.canonical };
  if (seo.ogImageUrl) {
    meta.openGraph = { ...base.openGraph, images: [{ url: seo.ogImageUrl }] };
    meta.twitter = { ...base.twitter, card: "summary_large_image", images: [seo.ogImageUrl] };
  }
  if (seo.noIndex) meta.robots = { index: false, follow: false };
  return meta;
}
