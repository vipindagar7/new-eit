/**
 * STANDALONE EDITION: there is no CMS in this version of the website.
 *
 * Every get* function in lib/content.ts (and friends) still calls cmsFetch()/cmsFetchOne(), but here
 * they always answer "no rows", so each section uses the content in its own file under src/data/**.
 * To change anything on the site, edit the matching file in src/data and save.
 *
 * Nothing in this file talks to the network.
 */

/** Always empty: content comes from src/data/**. */
export async function cmsFetch<T = Record<string, unknown>>(
  _moduleSlug: string,
  _params?: Record<string, string>,
  _revalidateSeconds?: number,
): Promise<T[]> {
  return [];
}

/** Always null: content comes from src/data/**. */
export async function cmsFetchOne<T = Record<string, unknown>>(_moduleSlug: string, _id: string, _revalidateSeconds?: number): Promise<T | null> {
  return null;
}

/** Always null: content comes from src/data/**. */
export async function cmsFetchOneBy<T = Record<string, unknown>>(_moduleSlug: string, _params: Record<string, string>, _revalidateSeconds?: number): Promise<T | null> {
  return null;
}

/** Builds an ImageAsset-shaped object from a row's flat `<prefix>Src`/`<prefix>Alt` columns (kept for the shared view-model code). */
export function cmsImage(row: Record<string, unknown>, prefix: string): { src: string; alt: string } | undefined {
  const src = row[`${prefix}Src`];
  if (typeof src !== "string" || src.length === 0) return undefined;
  const alt = row[`${prefix}Alt`];
  return { src, alt: typeof alt === "string" ? alt : "" };
}

/** A full web address is returned as is. Site pictures live under /public and are used directly, so anything else is undefined. */
export function cmsAssetUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  return /^https?:\/\//i.test(path) ? path : undefined;
}
