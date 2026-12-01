// Browser-safe helper shared by the announcement bar, popup and floating buttons (no CMS access here).

/** "/admissions/*" matches everything under /admissions; no lines = the fallback. */
export function pageMatches(pages: string | undefined, pathname: string, whenEmpty: boolean): boolean {
  const lines = (pages ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return whenEmpty;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return lines.some((l) => (l.endsWith("/*") ? path === l.slice(0, -2) || path.startsWith(l.slice(0, -1)) : path === l));
}
