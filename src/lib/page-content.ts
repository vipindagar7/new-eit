/**
 * Server-only: the free-form content blocks an editor adds to any page (CMS -> Site Builder ->
 * Page Content), and the documents the CMS lists on a page (Documents -> "List on page").
 * Everything fails open: no CMS, an error or an empty result is just "no extra content".
 */
import type { DocumentCategory, SiteDocument } from "@/types";
import { cmsAssetUrl, cmsFetch } from "./cms";

export interface BlockTable {
  columns: string[];
  rows: string[][];
}

export interface PageBlock {
  id: number;
  kind: "text" | "table" | "faq" | "people" | "links" | "documents" | "gallery";
  heading?: string;
  bodyHtml?: string;
  table?: BlockTable;
  sessionKey?: string;
  images: { src: string; alt: string; caption?: string }[];
}

// CMS rows are untyped JSON; each field is cast individually below.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CmsRow = Record<string, any>;

export const normalizePath = (path: string): string => {
  const trimmed = path.split("?")[0].replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
};

function toTable(value: unknown): BlockTable | undefined {
  if (!value || typeof value !== "object") return undefined;
  const v = value as { columns?: unknown; rows?: unknown };
  if (!Array.isArray(v.columns) || !Array.isArray(v.rows)) return undefined;
  const columns = v.columns.map((c) => String(c ?? ""));
  const rows = v.rows.map((r) => (Array.isArray(r) ? r.map((c) => String(c ?? "")) : []));
  if (columns.length === 0) return undefined;
  return { columns, rows };
}

/**
 * The visible blocks for a page, in order. `sessionKey` is the admission session being shown
 * (admissions pages only): a block tagged with another session is left out, an untagged block
 * shows in every session.
 */
export async function getPageBlocks(pagePath: string, sessionKey?: string): Promise<PageBlock[]> {
  const rows = await cmsFetch<CmsRow>("page-content", { pagePath: normalizePath(pagePath) });
  return rows
    .filter((r) => r.visible !== false)
    .filter((r) => !r.sessionKey || !sessionKey || r.sessionKey === sessionKey)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.id - b.id)
    .map((r) => ({
      id: r.id,
      kind: r.kind,
      heading: r.heading || undefined,
      bodyHtml: r.bodyHtml || undefined,
      table: toTable(r.data),
      sessionKey: r.sessionKey || undefined,
      images: ((r.images ?? []) as CmsRow[])
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map((i) => ({ src: cmsAssetUrl(i.imageSrc) ?? "", alt: i.imageAlt ?? "", caption: i.caption || undefined }))
        .filter((i) => i.src),
    }));
}

function toDocument(r: CmsRow): SiteDocument | null {
  const file = cmsAssetUrl(r.file);
  if (!r.title) return null;
  return {
    id: String(r.id),
    title: r.title,
    category: r.category as DocumentCategory,
    legacyPath: "",
    file: file ?? "",
    available: Boolean(r.available && file),
  };
}

const newestFirst = (a: CmsRow, b: CmsRow) => String(b.docDate ?? b.createdAt ?? "").localeCompare(String(a.docDate ?? a.createdAt ?? ""));

/** Documents the CMS lists on this page, newest first. */
export async function getDocumentsForPage(pagePath: string): Promise<SiteDocument[]> {
  const rows = await cmsFetch<CmsRow>("documents", { pagePath: normalizePath(pagePath) });
  return rows.sort(newestFirst).map(toDocument).filter((d): d is SiteDocument => d !== null);
}

/** CMS documents of a category (any page), newest first. */
export async function getCmsDocumentsByCategory(category: DocumentCategory): Promise<SiteDocument[]> {
  const rows = await cmsFetch<CmsRow>("documents", { category });
  return rows.sort(newestFirst).map(toDocument).filter((d): d is SiteDocument => d !== null);
}
