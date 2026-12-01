import { cmsFetch, cmsImage } from "@/lib/cms";

/**
 * Universal page configuration, CMS-managed from Site Builder -> Page Settings, Page Sections and
 * Sidebar Items in eit-cms-portal. Every function here fails open: a CMS that is down, unconfigured
 * or has no row for a page returns an empty/default result, and the page then renders exactly as
 * its own code already does.
 */

type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export type HeroHeadingSize = "small" | "medium" | "large" | "xlarge";
export type HeroHeight = "compact" | "standard" | "tall";

export interface PageSettings {
  heroHeadingSize?: HeroHeadingSize;
  heroHeight?: HeroHeight;
  heroBgColor?: string;
  heroBgImage?: { src: string; alt: string };
  heroOverlay?: number;
  heroBlur?: number;
  sidebarEnabled: boolean;
  sidebarTitle?: string;
  workflowEnabled: boolean;
}

export interface SectionConfig {
  slug: string;
  enabled: boolean;
  sortOrder?: number;
  bgMode: "none" | "color" | "gradient" | "image";
  bgColor?: string;
  bgGradientFrom?: string;
  bgGradientTo?: string;
  bgImage?: { src: string; alt: string };
  overlay?: number;
  blur?: number;
  /** Alternate layout key for a library section, e.g. "list" or "grid". Absent = the default layout. */
  variant?: string;
}

export interface SidebarItem {
  path: string;
  title: string;
}

const HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const color = (v: unknown): string | undefined => (typeof v === "string" && HEX.test(v) ? v : undefined);
const clamp = (v: unknown, max: number): number | undefined => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? undefined : Math.min(Math.max(Math.round(n), 0), max);
};
const oneOf = <T extends string>(v: unknown, allowed: readonly T[]): T | undefined => (allowed.includes(v as T) ? (v as T) : undefined);

function toSettings(r: Row): PageSettings {
  return {
    heroHeadingSize: oneOf(r.heroHeadingSize, ["small", "medium", "large", "xlarge"] as const),
    heroHeight: oneOf(r.heroHeight, ["compact", "standard", "tall"] as const),
    heroBgColor: color(r.heroBgColor),
    heroBgImage: cmsImage(r, "heroBgImage"),
    heroOverlay: clamp(r.heroOverlay, 90),
    heroBlur: clamp(r.heroBlur, 24),
    sidebarEnabled: r.sidebarEnabled !== false,
    sidebarTitle: typeof r.sidebarTitle === "string" && r.sidebarTitle ? r.sidebarTitle : undefined,
    workflowEnabled: r.workflowEnabled === true,
  };
}

/** Normalizes "/about/" and "about" to "/about"; the homepage stays "/". */
function norm(path: string): string {
  const p = "/" + path.replace(/^\/+/, "").replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

/** Settings for every page that has a row, keyed by normalized path. One request, shared by the hero, the shell and the sidebar. */
export async function getAllPageSettings(): Promise<Map<string, PageSettings>> {
  const rows = await cmsFetch<Row>("page-settings");
  const map = new Map<string, PageSettings>();
  for (const r of rows) if (typeof r.pagePath === "string") map.set(norm(r.pagePath), toSettings(r));
  return map;
}

const DEFAULT_SETTINGS: PageSettings = { sidebarEnabled: true, workflowEnabled: false };

export async function getPageSettings(path: string): Promise<PageSettings> {
  return (await getAllPageSettings()).get(norm(path)) ?? DEFAULT_SETTINGS;
}

export async function getPageSectionConfigs(path: string): Promise<Map<string, SectionConfig>> {
  const rows = await cmsFetch<Row>("page-sections", { pagePath: norm(path) });
  const map = new Map<string, SectionConfig>();
  for (const r of rows) {
    if (typeof r.sectionSlug !== "string") continue;
    map.set(r.sectionSlug, {
      slug: r.sectionSlug,
      enabled: r.enabled !== false,
      sortOrder: typeof r.sortOrder === "number" ? r.sortOrder : undefined,
      bgMode: oneOf(r.bgMode, ["none", "color", "gradient", "image"] as const) ?? "none",
      bgColor: color(r.bgColor),
      bgGradientFrom: color(r.bgGradientFrom),
      bgGradientTo: color(r.bgGradientTo),
      bgImage: cmsImage(r, "bgImage"),
      overlay: clamp(r.overlay, 90),
      blur: clamp(r.blur, 24),
      variant: typeof r.variant === "string" && /^[a-z0-9-]{1,30}$/.test(r.variant) ? r.variant : undefined,
    });
  }
  return map;
}

/** CMS-edited sidebar links for a page group's root (e.g. "/about"), in order, hidden ones removed. null = none configured, use the automatic menu-built sidebar. */
export async function getSidebarItems(pagePath: string): Promise<SidebarItem[] | null> {
  const rows = await cmsFetch<Row>("sidebar-items", { pagePath: norm(pagePath) });
  const items = rows
    .filter((r) => r.visible !== false && typeof r.href === "string" && typeof r.label === "string")
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => ({ path: r.href as string, title: r.label as string }));
  return items.length > 0 ? items : null;
}
