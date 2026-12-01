import { cmsAssetUrl, cmsFetch } from "@/lib/cms";

/**
 * Site-wide attention items, CMS-managed from Site Builder: popups, announcement bars, promo
 * banners and admission sessions. Everything fails open: no CMS, no rows or a CMS error means
 * nothing is shown and the page is unchanged. Dates are read as India time.
 */
type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const hex = (v: unknown) => (typeof v === "string" && HEX.test(v) ? v : undefined);
const str = (v: unknown) => (typeof v === "string" && v.trim() ? v : undefined);

/** Today in India as YYYY-MM-DD. */
export function todayIST(now: Date = new Date()): string {
  return now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

/** Within [start, end] inclusive, either side open. */
export function inWindow(start: unknown, end: unknown, today = todayIST()): boolean {
  if (typeof start === "string" && start && today < start) return false;
  if (typeof end === "string" && end && today > end) return false;
  return true;
}

export { pageMatches } from "@/lib/promo-match";

const byOrder = (a: Row, b: Row) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0);

export interface PopupItem {
  id: number;
  title: string;
  bodyHtml?: string;
  image?: { src: string; alt: string };
  buttonLabel?: string;
  buttonHref?: string;
  buttonColor?: string;
  pages?: string;
  frequency: "every-visit" | "hours" | "once";
  repeatHours: number;
}

/** Popups that are on and inside their dates. Which page shows which one is decided in the browser, where the path is known. */
export async function getActivePopups(): Promise<PopupItem[]> {
  const today = todayIST();
  return (await cmsFetch<Row>("site-popups"))
    .filter((r) => r.enabled !== false && typeof r.title === "string" && inWindow(r.startDate, r.endDate, today))
    .sort(byOrder)
    .map((r) => ({
      id: Number(r.id),
      title: r.title,
      bodyHtml: str(r.bodyHtml),
      image: cmsAssetUrl(str(r.imageSrc)) ? { src: cmsAssetUrl(str(r.imageSrc)) as string, alt: typeof r.imageAlt === "string" ? r.imageAlt : "" } : undefined,
      buttonLabel: str(r.buttonLabel),
      buttonHref: str(r.buttonHref),
      buttonColor: hex(r.buttonColor),
      pages: str(r.pages),
      frequency: r.frequency === "every-visit" || r.frequency === "once" ? r.frequency : "hours",
      repeatHours: Number.isFinite(Number(r.repeatHours)) && Number(r.repeatHours) > 0 ? Math.min(Number(r.repeatHours), 8760) : 24,
    }));
}

export interface AnnouncementItem {
  id: number;
  message: string;
  linkLabel?: string;
  linkHref?: string;
  bgColor?: string;
  textColor?: string;
  pages?: string;
  dismissible: boolean;
}

export async function getActiveAnnouncements(): Promise<AnnouncementItem[]> {
  const today = todayIST();
  return (await cmsFetch<Row>("announcement-bars"))
    .filter((r) => r.enabled !== false && typeof r.message === "string" && inWindow(r.startDate, r.endDate, today))
    .sort(byOrder)
    .map((r) => ({
      id: Number(r.id),
      message: r.message,
      linkLabel: str(r.linkLabel),
      linkHref: str(r.linkHref),
      bgColor: hex(r.bgColor),
      textColor: hex(r.textColor),
      pages: str(r.pages),
      dismissible: r.dismissible !== false,
    }));
}

export type PromoPlacement = "home-top" | "home-middle" | "home-bottom";

export interface PromoItem {
  id: number;
  html: string;
  css: string;
  placement: PromoPlacement;
}

export async function getActivePromos(): Promise<PromoItem[]> {
  const today = todayIST();
  return (await cmsFetch<Row>("promo-banners"))
    .filter((r) => r.enabled !== false && typeof r.html === "string" && r.html.trim() && inWindow(r.startDate, r.endDate, today))
    .sort(byOrder)
    .map((r) => ({
      id: Number(r.id),
      html: r.html,
      css: typeof r.css === "string" ? r.css : "",
      placement: r.placement === "home-middle" || r.placement === "home-bottom" ? r.placement : "home-top",
    }));
}

export interface AdmissionSession {
  id: number;
  key: string;
  name: string;
  startDate: string;
  endDate: string;
  mode: "auto" | "open" | "closed";
  openMessage?: string;
  closedMessage?: string;
  applyHref?: string;
  /** "link": Apply goes to applyHref. "form": visitors fill the enquiry form on the Admissions page. */
  applyMode: "link" | "form";
  helplinePhone?: string;
  helplineEmail?: string;
  archiveHtml?: string;
}

export async function getAdmissionSessions(): Promise<AdmissionSession[]> {
  return (await cmsFetch<Row>("admission-sessions"))
    .filter((r) => typeof r.sessionKey === "string" && typeof r.name === "string" && typeof r.startDate === "string" && typeof r.endDate === "string")
    .map((r) => ({
      id: Number(r.id),
      key: r.sessionKey,
      name: r.name,
      startDate: r.startDate,
      endDate: r.endDate,
      mode: r.mode === "open" || r.mode === "closed" ? r.mode : "auto",
      openMessage: str(r.openMessage),
      closedMessage: str(r.closedMessage),
      applyHref: str(r.applyHref),
      applyMode: (r.applyMode === "form" ? "form" : "link") as "link" | "form",
      helplinePhone: str(r.helplinePhone),
      helplineEmail: str(r.helplineEmail),
      archiveHtml: str(r.archiveHtml),
    }))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export type SessionState = "open" | "upcoming" | "ended";

/** The manual override wins; otherwise the dates decide. */
export function sessionState(s: AdmissionSession, today = todayIST()): SessionState {
  if (s.mode === "open") return "open";
  if (s.mode === "closed") return today < s.startDate ? "upcoming" : "ended";
  if (today < s.startDate) return "upcoming";
  if (today > s.endDate) return "ended";
  return "open";
}

export interface AdmissionsStatus {
  /** The session visitors can apply to right now, if any. */
  live?: AdmissionSession;
  /** When nothing is live: the next session to open, if one is scheduled. */
  next?: AdmissionSession;
  /** Ended sessions, newest first, each with an archive page. */
  past: AdmissionSession[];
}

export async function getAdmissionsStatus(): Promise<AdmissionsStatus> {
  const today = todayIST();
  const sessions = await getAdmissionSessions();
  const live = sessions.find((s) => sessionState(s, today) === "open");
  const upcoming = sessions.filter((s) => sessionState(s, today) === "upcoming").sort((a, b) => a.startDate.localeCompare(b.startDate));
  return { live, next: live ? undefined : upcoming[0], past: sessions.filter((s) => sessionState(s, today) === "ended") };
}

/** "2026-11-30" as "30 November 2026". */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Admission session whose content the Admissions pages show: the live one, else the next one to open, else the newest ended one. Empty when no session is set up. */
export async function currentSessionKey(): Promise<string | undefined> {
  const status = await getAdmissionsStatus();
  return (status.live ?? status.next ?? status.past[0])?.key;
}
