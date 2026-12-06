/**
 * Server-only: events, notices and galleries from the CMS, shaped for the Events, Notices, Gallery
 * and Campus Life pages. Hidden rows never reach this code (the CMS public API drops them).
 */
import { cmsAssetUrl, cmsFetch } from "./cms";
import { slugify, todayIso, yearOf } from "./dates";
import { events as localEvents } from "@/lib/data/events/events";
import { announcements as localNotices } from "@/lib/data/events/announcements";
import { galleries as localGalleries } from "@/lib/data/campus/galleries";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export interface Img { src: string; alt: string; caption?: string }
export interface EventFull {
  id: string;
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  eventType?: string;
  sessionKey?: string;
  departmentSlug?: string;
  venue?: string;
  venueMapUrl?: string;
  summary?: string;
  description?: string;
  schedule?: string;
  image?: Img;
  speakers: { name: string; designation?: string; photo?: Img }[];
  files: { title: string; src: string }[];
  photos: Img[];
  /** External photo album (Google Photos). */
  albumUrl?: string;
  registrationMode: "none" | "form" | "link";
  registrationUrl?: string;
  registrationDeadline?: string;
  capacity?: number;
  featured: boolean;
  status: "upcoming" | "past";
  year: number;
}

const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const img = (src: unknown, alt: unknown, caption?: unknown): Img | undefined => {
  const url = cmsAssetUrl(typeof src === "string" ? src : undefined);
  return url ? { src: url, alt: str(alt) ?? "", caption: str(caption) } : undefined;
};

/** Event type for the filters, worked out from the title of an event in src/data. */
const eventTypeOf = (title: string): string => {
  const t = title.toLowerCase();
  if (/fest|echiesta|dandiya|tashanbaaz|thanksgiving|independence|yoga|homecoming|aarohan/.test(t)) return "Cultural & celebrations";
  if (/ranbhumi|premier league|sports|udghosh/.test(t)) return "Sports";
  if (/conference|icastsd|etesm/.test(t)) return "Conferences";
  if (/fdp|faculty development/.test(t)) return "Faculty development";
  if (/job fair|placement|drive|conclave|career|skill up/.test(t)) return "Placements & careers";
  if (/hack|ideathon/.test(t)) return "Hackathons";
  if (/inauguration|lab/.test(t)) return "Lab inaugurations";
  return "Workshops & talks";
};

/** Without a CMS the events come from src/data (events.events). */
function eventsFromData(): EventFull[] {
  const today = todayIso();
  return localEvents
    .map((e) => ({
      id: e.id,
      slug: e.id.replace(/^event-/, ""),
      title: e.title,
      date: e.date,
      endDate: e.endDate,
      eventType: eventTypeOf(e.title),
      departmentSlug: e.departmentSlug,
      venue: e.venue,
      summary: e.summary,
      image: e.image ? { src: e.image.src, alt: e.image.alt } : undefined,
      speakers: [],
      files: [],
      photos: [...(e.image ? [{ src: e.image.src, alt: e.image.alt }] : []), ...((e as { gallery?: { src: string; alt: string }[] }).gallery ?? [])],
      albumUrl: e.albumUrl,
      registrationMode: "none" as const,
      featured: false,
      status: ((e.endDate ?? e.date) >= today ? "upcoming" : "past") as "upcoming" | "past",
      year: yearOf(e.date),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getAllEvents(): Promise<EventFull[]> {
  const rows = await cmsFetch<Row>("events");
  if (rows.length === 0) return eventsFromData();
  const today = todayIso();
  const seen = new Map<string, number>();
  const events = rows.map((r) => {
    let slug = str(r.slug) ?? slugify(String(r.title)) ?? String(r.id);
    if (!slug) slug = String(r.id);
    const n = (seen.get(slug) ?? 0) + 1;
    seen.set(slug, n);
    if (n > 1) slug = `${slug}-${String(r.id).slice(0, 4)}`;
    const end = str(r.endDate);
    const status = (r.statusOverride ?? ((end ?? r.date) >= today ? "upcoming" : "past")) as "upcoming" | "past";
    return {
      id: String(r.id),
      slug,
      title: String(r.title),
      date: String(r.date),
      endDate: end,
      eventType: str(r.eventType),
      sessionKey: str(r.sessionKey),
      departmentSlug: str(r.departmentSlug),
      venue: str(r.venue),
      venueMapUrl: str(r.venueMapUrl),
      summary: str(r.summary),
      description: str(r.description),
      schedule: str(r.schedule),
      image: img(r.imageSrc, r.imageAlt),
      speakers: (Array.isArray(r.speakers) ? r.speakers : []).map((s: Row) => ({ name: String(s.name), designation: str(s.designation), photo: img(s.photoSrc, s.photoAlt) })),
      files: (Array.isArray(r.files) ? r.files : []).flatMap((f: Row) => {
        const src = cmsAssetUrl(f.fileSrc);
        return src ? [{ title: String(f.title), src }] : [];
      }),
      photos: (Array.isArray(r.photos) ? r.photos : []).flatMap((p: Row) => {
        const i = img(p.imageSrc, p.imageAlt, p.caption);
        return i ? [i] : [];
      }),
      registrationMode: (["form", "link"].includes(r.registrationMode) ? r.registrationMode : "none") as EventFull["registrationMode"],
      registrationUrl: str(r.registrationUrl),
      registrationDeadline: str(r.registrationDeadline),
      capacity: typeof r.capacity === "number" ? r.capacity : undefined,
      featured: r.featured === true,
      status,
      year: yearOf(String(r.date)),
    } satisfies EventFull;
  });
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

export const upcomingOf = (events: EventFull[]) => events.filter((e) => e.status === "upcoming");
export const pastOf = (events: EventFull[]) => events.filter((e) => e.status === "past").sort((a, b) => b.date.localeCompare(a.date));

export async function getEventBySlug(slug: string): Promise<EventFull | null> {
  return (await getAllEvents()).find((e) => e.slug === slug) ?? null;
}

/** The ticked "next big event" that is still ahead, else the nearest upcoming one that has a start date in the future. */
export function countdownEvent(events: EventFull[]): EventFull | null {
  const today = todayIso();
  const ahead = upcomingOf(events).filter((e) => e.date >= today);
  return ahead.find((e) => e.featured) ?? null;
}

export function registrationOpen(e: EventFull): boolean {
  if (e.status !== "upcoming" || e.registrationMode === "none") return false;
  return !(e.registrationDeadline && e.registrationDeadline < todayIso());
}

// ---- Notices ---------------------------------------------------------------------------------

export interface NoticeFull {
  id: string;
  title: string;
  date: string;
  href?: string;
  file?: string;
  important: boolean;
  pinned: boolean;
  sessionKey?: string;
  departmentSlugs: string[];
}

export async function getAllNotices(): Promise<NoticeFull[]> {
  const rows = await cmsFetch<Row>("notices");
  if (rows.length === 0) {
    // Without a CMS: src/data events.announcements.
    return localNotices
      .map((n) => ({ id: n.id, title: n.title, date: n.date, href: n.href, important: Boolean(n.important), pinned: false, departmentSlugs: [] as string[] }))
      .sort((a, b) => Number(b.important) - Number(a.important) || b.date.localeCompare(a.date));
  }
  const today = todayIso();
  return rows
    .filter((r) => !(typeof r.expiresOn === "string" && r.expiresOn && r.expiresOn < today))
    .map((r) => ({
      id: String(r.id),
      title: String(r.title),
      date: String(r.date),
      href: str(r.href),
      file: cmsAssetUrl(str(r.fileSrc)),
      important: r.important === true,
      pinned: r.pinned === true,
      sessionKey: str(r.sessionKey),
      departmentSlugs: Array.isArray(r.departmentSlugs) ? r.departmentSlugs.map(String) : [],
    }))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || Number(b.important) - Number(a.important) || b.date.localeCompare(a.date));
}

/** The main notices page shows university-wide notices only. */
export async function getUniversityNotices(): Promise<NoticeFull[]> {
  return (await getAllNotices()).filter((n) => n.departmentSlugs.length === 0);
}

// ---- Galleries -------------------------------------------------------------------------------

export interface GalleryAlbum {
  id: string;
  title: string;
  eventType: string;
  year?: number;
  description?: string;
  cover?: Img;
  photos: Img[];
}

export async function getGalleries(): Promise<GalleryAlbum[]> {
  const rows = await cmsFetch<Row>("galleries");
  if (rows.length === 0) {
    // Without a CMS: src/data campus.galleries.
    return localGalleries.map((g) => {
      const photos = g.images.map((i) => ({ src: i.image.src, alt: i.image.alt, caption: i.caption }));
      const years = g.images.map((i) => i.year).filter((y): y is number => typeof y === "number");
      return { id: g.id.replace(/^gal-/, ""), title: g.title, eventType: g.title, year: years.length ? Math.max(...years) : undefined, cover: photos[0], photos };
    });
  }
  return rows.map((r) => {
    const photos = (Array.isArray(r.photos) ? r.photos : []).flatMap((p: Row) => {
      const i = img(p.imageSrc, p.imageAlt, p.caption);
      return i ? [i] : [];
    });
    return {
      id: String(r.id),
      title: String(r.title),
      eventType: str(r.eventType) ?? "Other",
      year: typeof r.year === "number" ? r.year : undefined,
      description: str(r.description),
      cover: img(r.coverSrc, r.coverAlt) ?? photos[0],
      photos,
    };
  });
}

/** Albums grouped by event type, newest year first inside each. */
export function groupAlbums(albums: GalleryAlbum[]): { type: string; albums: GalleryAlbum[] }[] {
  const map = new Map<string, GalleryAlbum[]>();
  for (const a of albums) map.set(a.eventType, [...(map.get(a.eventType) ?? []), a]);
  return [...map.entries()]
    .map(([type, list]) => ({ type, albums: list.sort((a, b) => (b.year ?? 0) - (a.year ?? 0)) }))
    .sort((a, b) => a.type.localeCompare(b.type));
}

// ---- Calendar file ---------------------------------------------------------------------------

const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const icsDate = (iso: string, plusDays = 0) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plusDays);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
};

/** A one-event .ics file (all-day, so no time zone guesswork). */
export function eventIcs(e: EventFull, url: string): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EIT Faridabad//Events//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@eit-faridabad`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}`,
    `DTSTART;VALUE=DATE:${icsDate(e.date)}`,
    `DTEND;VALUE=DATE:${icsDate(e.endDate ?? e.date, 1)}`,
    `SUMMARY:${icsText(e.title)}`,
    ...(e.venue ? [`LOCATION:${icsText(e.venue)}`] : []),
    `DESCRIPTION:${icsText(`${e.summary ?? ""}\n${url}`.trim())}`,
    `URL:${url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Google Calendar "add event" link. */
export function googleCalendarUrl(e: EventFull, url: string): string {
  const q = new URLSearchParams({ action: "TEMPLATE", text: e.title, dates: `${icsDate(e.date)}/${icsDate(e.endDate ?? e.date, 1)}`, details: `${e.summary ?? ""}\n${url}`.trim() });
  if (e.venue) q.set("location", e.venue);
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

/** The shape SmartImage wants. CMS images are always "ready": their address is the CMS's own. */
export const toResolved = (i?: Img): { src: string; alt: string; ready: boolean } | undefined => (i ? { src: i.src, alt: i.alt, ready: true } : undefined);
