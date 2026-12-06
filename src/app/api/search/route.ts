import { NextResponse } from "next/server";
import { allRoutes } from "@/lib/data/site/routes";
import { cmsFetch } from "@/lib/cms";
import { getAllEvents, getUniversityNotices } from "@/lib/events";
import { getSiteSettings } from "@/lib/site-data";

/**
 * Site search. Builds the index from the route list plus whatever the CMS has (events, notices,
 * publications, people), limited to the kinds the editors left switched on in Site Settings.
 * Plain word matching over titles; no outside search service. Hidden or expired items never get here
 * because the CMS public API and the notice/event getters already drop them.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;
interface Hit { href: string; label: string; kind: string; hint?: string }

const MAX = 12;
const norm = (s: string) => s.toLowerCase();

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.slice(0, 80) ?? "";
  const words = norm(q).split(/\s+/).filter((w) => w.length > 0);
  if (words.length === 0) return NextResponse.json({ results: [] });

  const settings = await getSiteSettings();
  const index: Hit[] = [];

  if (settings.search.pages) {
    for (const r of allRoutes) if (r.path !== "/") index.push({ href: r.path, label: r.title, kind: "Page", hint: r.path.replace(/[/-]/g, " ") });
  }
  const jobs: Promise<void>[] = [];
  if (settings.search.events)
    jobs.push(getAllEvents().then((list) => { for (const e of list) index.push({ href: `/events/${e.slug}`, label: e.title, kind: "Event", hint: `${e.eventType ?? ""} ${e.venue ?? ""} ${e.summary ?? ""}` }); }));
  if (settings.search.notices)
    jobs.push(getUniversityNotices().then((list) => { for (const n of list) index.push({ href: n.file ?? n.href ?? "/events/notices", label: n.title, kind: "Notice" }); }));
  if (settings.search.publications)
    jobs.push(cmsFetch<Row>("publications").then((rows) => { for (const r of rows) index.push({ href: r.url || "/research/journal-papers", label: String(r.title), kind: "Publication", hint: `${(r.authors ?? []).join(" ")} ${r.venue ?? ""} ${r.year ?? ""}` }); }));
  if (settings.search.people)
    jobs.push(cmsFetch<Row>("alumni").then((rows) => { for (const r of rows) index.push({ href: "/alumni", label: String(r.name), kind: "Alumni", hint: `${r.company ?? ""} ${r.role ?? ""} ${r.batch ?? ""}` }); }));
  await Promise.all(jobs);

  const results = index
    .map((h) => {
      const label = norm(h.label);
      const hay = `${label} ${norm(h.hint ?? "")}`;
      if (!words.every((w) => hay.includes(w))) return null;
      // Title matches rank above matches that are only in the extra text.
      return { h, score: words.every((w) => label.includes(w)) ? (label.startsWith(words[0]) ? 0 : 1) : 2 };
    })
    .filter((x): x is { h: Hit; score: number } => x !== null)
    .sort((a, b) => a.score - b.score)
    .slice(0, MAX)
    .map(({ h }) => ({ href: h.href, label: h.label, kind: h.kind }));

  return NextResponse.json({ results }, { headers: { "Cache-Control": "public, max-age=30" } });
}
