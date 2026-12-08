import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/data/site/routes";
import { getEmptyPages } from "@/lib/empty-pages";
import { SITE_URL } from "@/lib/constants";
import { cmsFetch } from "@/lib/cms";
import { getOpenings } from "@/lib/campus";
import { centreSlug, getCmsOnlyPrograms } from "@/lib/content";
import { getAllDepartments } from "@/lib/departments";
import { getAllEvents, getGalleries } from "@/lib/events";
import { getLegalPages } from "@/lib/site-data";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

/**
 * Every public page that should be found: the built-in pages plus whatever the CMS adds (pages,
 * events, galleries, openings, legal pages, centres, programs, departments). A page an editor
 * marked "hide from search engines" in SEO is left out, so the sitemap never contradicts the page.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, seo, events, albums, openings, legal, centres, programs, departments] = await Promise.all([
    cmsFetch<Row>("pages"),
    cmsFetch<Row>("seo-settings"),
    getAllEvents(),
    getGalleries(),
    getOpenings(),
    getLegalPages(),
    cmsFetch<Row>("centres"),
    getCmsOnlyPrograms(),
    getAllDepartments(),
  ]);

  const noindex = new Set(seo.filter((r) => r.noIndex === true).map((r) => String(r.pagePath)));
  for (const p of await getEmptyPages()) noindex.add(p); // no data yet: not listed
  const out = new Map<string, MetadataRoute.Sitemap[number]>();
  const add = (path: string, priority = 0.6, changeFrequency: "daily" | "weekly" | "monthly" = "monthly", lastModified?: string) => {
    if (!path || noindex.has(path) || out.has(path)) return;
    out.set(path, { url: new URL(path, SITE_URL).toString(), changeFrequency, priority, ...(lastModified ? { lastModified } : {}) });
  };

  for (const r of allRoutes) add(r.path, r.path === "/" ? 1 : 0.6);
  for (const p of pages) if (p.slug) add(`/${p.slug}`);
  for (const e of events) add(`/events/${e.slug}`, e.status === "upcoming" ? 0.7 : 0.4, "weekly", e.date);
  for (const a of albums) if (a.photos.length > 0) add(`/gallery/${a.id}`, 0.4);
  for (const o of openings) if (o.open) add(`/careers/${o.id}`, 0.5, "weekly", o.postedOn);
  for (const l of legal) if (l.bodyHtml) add(`/legal/${l.slug}`, 0.2);
  for (const c of centres) if (c.visible !== false) add(`/centres/${centreSlug(c)}`);
  for (const p of programs) add(`/programs/${p.slug}`, 0.7);
  for (const d of departments) {
    add(`/departments/${d.slug}`, 0.7);
    for (const s of d.sections) add(`/departments/${d.slug}/${s.slug}`, 0.5);
  }
  return [...out.values()];
}
