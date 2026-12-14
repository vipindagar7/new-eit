/**
 * Server-only getters for the site-wide settings the CMS manages: header and footer texts, the
 * contact details every part of the site shares, offices, contact-form subjects, legal pages,
 * badges and menu edits. Every getter fails open: no CMS (or no row) gives the defaults the site
 * already had, so nothing changes until an editor changes it.
 */
import { siteConfig } from "@/lib/data/site/site";
import { cmsAssetUrl, cmsFetch } from "./cms";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export interface SiteSettings {
  siteName?: string;
  tagline?: string;
  logo?: { src: string; alt: string };
  headerCtaVisible: boolean;
  headerCtaLabel?: string;
  headerCtaHref?: string;
  utilityBarEnabled: boolean;
  utilityHelpline?: string;
  utilityApplyLabel?: string;
  utilityApplyHref?: string;
  footerAbout?: string;
  footerCopyright?: string;
  cursorEnabled: boolean;
  pageCurlEnabled: boolean;
  accessibilityBarEnabled: boolean;
  cookieBannerEnabled: boolean;
  cookieBannerText?: string;
  cookieBannerLink?: string;
  search: { pages: boolean; events: boolean; notices: boolean; publications: boolean; people: boolean };
  campusIntro?: string;
  virtualTourUrl?: string;
  robotsExtra?: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  headerCtaVisible: true,
  utilityBarEnabled: false,
  cursorEnabled: false,
  pageCurlEnabled: true,
  accessibilityBarEnabled: false,
  cookieBannerEnabled: false,
  search: { pages: true, events: true, notices: true, publications: true, people: true },
};

const text = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const on = (v: unknown, fallback: boolean): boolean => (typeof v === "boolean" ? v : fallback);

export async function getSiteSettings(): Promise<SiteSettings> {
  const row = (await cmsFetch<Row>("site-settings"))[0];
  if (!row) return DEFAULT_SETTINGS;
  const logoSrc = cmsAssetUrl(row.logoSrc);
  return {
    siteName: text(row.siteName),
    tagline: text(row.tagline),
    logo: logoSrc ? { src: logoSrc, alt: text(row.logoAlt) ?? text(row.siteName) ?? siteConfig.name } : undefined,
    headerCtaVisible: on(row.headerCtaVisible, true),
    headerCtaLabel: text(row.headerCtaLabel),
    headerCtaHref: text(row.headerCtaHref),
    utilityBarEnabled: on(row.utilityBarEnabled, false),
    utilityHelpline: text(row.utilityHelpline),
    utilityApplyLabel: text(row.utilityApplyLabel),
    utilityApplyHref: text(row.utilityApplyHref),
    footerAbout: text(row.footerAbout),
    footerCopyright: text(row.footerCopyright),
    cursorEnabled: on(row.cursorEnabled, false),
    pageCurlEnabled: on(row.pageCurlEnabled, true),
    accessibilityBarEnabled: on(row.accessibilityBarEnabled, false),
    cookieBannerEnabled: on(row.cookieBannerEnabled, false),
    cookieBannerText: text(row.cookieBannerText),
    cookieBannerLink: text(row.cookieBannerLink),
    search: {
      pages: on(row.searchPages, true),
      events: on(row.searchEvents, true),
      notices: on(row.searchNotices, true),
      publications: on(row.searchPublications, true),
      people: on(row.searchPeople, true),
    },
    campusIntro: text(row.campusIntro),
    virtualTourUrl: text(row.virtualTourUrl),
    robotsExtra: text(row.robotsExtra),
  };
}

export interface ContactInfo {
  address?: string;
  phones: string[];
  emails: string[];
  phone?: string;
  email?: string;
  whatsapp?: string;
  hours?: string;
  mapEmbedUrl?: string;
  mapLink?: string;
  howToReach?: string;
  hr: { name?: string; email?: string; phone?: string };
}

const list = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : []);

/** One set of contact details for the whole site; the CMS row wins over the (empty) built-in defaults. */
export async function getContactInfo(): Promise<ContactInfo> {
  const row = (await cmsFetch<Row>("contact-settings"))[0] ?? {};
  const phones = list(row.phones);
  const emails = list(row.emails);
  if (phones.length === 0 && siteConfig.contact.phone) phones.push(siteConfig.contact.phone);
  if (emails.length === 0 && siteConfig.contact.email) emails.push(siteConfig.contact.email);
  return {
    address: text(row.address) ?? text(siteConfig.contact.address),
    phones,
    emails,
    phone: phones[0],
    email: emails[0],
    whatsapp: text(row.whatsapp)?.replace(/[^\d]/g, ""),
    hours: text(row.hours),
    mapEmbedUrl: text(row.mapEmbedUrl),
    mapLink: text(row.mapLink),
    howToReach: text(row.howToReach),
    hr: { name: text(row.hrName), email: text(row.hrEmail), phone: text(row.hrPhone) },
  };
}

export interface Office { id: string; name: string; head?: string; phone?: string; email?: string; hours?: string; note?: string }

export async function getOffices(): Promise<Office[]> {
  const rows = await cmsFetch<Row>("offices");
  return rows
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => ({ id: String(r.id), name: String(r.name), head: text(r.head), phone: text(r.phone), email: text(r.email), hours: text(r.hours), note: text(r.note) }));
}

export async function getContactSubjects(): Promise<string[]> {
  const rows = await cmsFetch<Row>("contact-subjects");
  return rows.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)).map((r) => String(r.label));
}

export interface LegalPage { slug: string; title: string; bodyHtml?: string; updatedOn?: string; showInFooter: boolean }

export async function getLegalPages(): Promise<LegalPage[]> {
  const rows = await cmsFetch<Row>("legal-pages");
  return rows
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => ({ slug: String(r.slug), title: String(r.title), bodyHtml: text(r.bodyHtml), updatedOn: text(r.updatedOn), showInFooter: on(r.showInFooter, true) }));
}

export interface Badge { id: string; label: string; image?: { src: string; alt: string }; href?: string; placement: "header" | "footer" }

export async function getBadges(): Promise<Badge[]> {
  const rows = await cmsFetch<Row>("site-badges");
  return rows
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => {
      const src = cmsAssetUrl(r.imageSrc);
      return { id: String(r.id), label: String(r.label), image: src ? { src, alt: text(r.imageAlt) ?? String(r.label) } : undefined, href: text(r.href), placement: r.placement === "header" ? "header" : "footer" };
    });
}

export type MenuOverrideKind = "primary" | "footer-column" | "footer-link" | "legal-link";
export type MenuOverride = { label?: string; visible: boolean; sortOrder?: number };

/** Menu edits keyed by kind and item key (a link, or a footer column's title). */
export async function getMenuOverrides(): Promise<Map<string, MenuOverride>> {
  const rows = await cmsFetch<Row>("menu-overrides");
  const map = new Map<string, MenuOverride>();
  for (const r of rows) {
    map.set(`${r.kind}:${r.key}`, { label: text(r.label), visible: on(r.visible, true), sortOrder: typeof r.sortOrder === "number" ? r.sortOrder : undefined });
  }
  return map;
}

/** Renames, hides and re-orders `items` using the overrides of one kind. Items without a row keep their place and label. */
export function applyOverrides<T>(items: T[], kind: MenuOverrideKind, overrides: Map<string, MenuOverride>, keyOf: (item: T) => string, relabel: (item: T, label: string) => T): T[] {
  const edited = items
    .map((item, index) => {
      const o = overrides.get(`${kind}:${keyOf(item)}`);
      return { item: o?.label ? relabel(item, o.label) : item, hidden: o ? !o.visible : false, order: o?.sortOrder ?? index, index };
    })
    .filter((e) => !e.hidden);
  edited.sort((a, b) => a.order - b.order || a.index - b.index);
  return edited.map((e) => e.item);
}
