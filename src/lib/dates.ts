/** Small date helpers for "YYYY-MM-DD" strings, shared by the events, notices and careers code. */
export const todayIso = (): string => new Date().toISOString().slice(0, 10);

export function formatDay(iso: string | null | undefined): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function formatRange(start: string, end?: string | null): string {
  if (!end || end === start) return formatDay(start);
  const [y1, m1] = start.split("-").map(Number);
  const [y2, m2] = end.split("-").map(Number);
  if (y1 === y2 && m1 === m2) return `${Number(start.slice(8))} to ${formatDay(end)}`;
  return `${formatDay(start)} to ${formatDay(end)}`;
}

export const yearOf = (iso: string): number => Number(iso.slice(0, 4));
export const monthShort = (iso: string): string => new Date(Date.UTC(2000, Number(iso.slice(5, 7)) - 1, 1)).toLocaleDateString("en-IN", { month: "short", timeZone: "UTC" });
export const dayOf = (iso: string): string => String(Number(iso.slice(8, 10)));

export const slugify = (s: string): string =>
  s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
