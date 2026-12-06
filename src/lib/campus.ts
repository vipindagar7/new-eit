/** Server-only: Campus Life extras, the alumni directory and career openings, from the CMS. */
import { cmsAssetUrl, cmsFetch } from "./cms";
import { todayIso } from "./dates";
import { alumniRecords } from "@/lib/data/alumni/alumni";
import type { Img } from "./events";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;
const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const img = (src: unknown, alt: unknown): Img | undefined => {
  const url = cmsAssetUrl(typeof src === "string" ? src : undefined);
  return url ? { src: url, alt: str(alt) ?? "" } : undefined;
};

export const FACILITY_SECTIONS = [
  { key: "hostel", title: "Hostel" },
  { key: "transport", title: "Transport" },
  { key: "cafeteria", title: "Cafeteria" },
  { key: "sports", title: "Sports" },
  { key: "other", title: "More on campus" },
] as const;

export interface Facility { id: string; name: string; category: string; description?: string; image?: Img; href?: string }

export async function getFacilities(): Promise<Facility[]> {
  const rows = await cmsFetch<Row>("facilities");
  return rows
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => ({ id: String(r.id), name: String(r.name), category: str(r.category) ?? "other", description: str(r.description), image: img(r.imageSrc, r.imageAlt), href: str(r.href) }));
}

export interface AlumniPerson { id: string; name: string; batch: string; programSlug?: string; company?: string; role?: string; story?: string; photo?: Img; href?: string }

export async function getAlumniDirectory(): Promise<AlumniPerson[]> {
  const rows = await cmsFetch<Row>("alumni");
  if (rows.length === 0) {
    // No CMS: the Alumni Placement Record in src/data (alumni.records), newest batch first, highest package first.
    return alumniRecords
      .map((r, i) => ({ r, i }))
      .sort((a, b) => b.r.batch.localeCompare(a.r.batch) || Number(Boolean(b.r.featured)) - Number(Boolean(a.r.featured)) || a.i - b.i)
      .map(({ r }) => ({ id: r.id, name: r.name, batch: r.batch, company: r.company || undefined, role: [r.programme, r.role, r.package, r.location].filter(Boolean).join(" · ") || undefined, photo: r.photo ? { src: r.photo.src, alt: r.photo.alt } : undefined }));
  }
  return rows
    .sort((a, b) => String(b.batch).localeCompare(String(a.batch)) || (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => ({ id: String(r.id), name: String(r.name), batch: String(r.batch), programSlug: str(r.programSlug), company: str(r.company), role: str(r.role), story: str(r.story), photo: img(r.photoSrc, r.photoAlt), href: str(r.href) }));
}

export interface Opening {
  id: string;
  title: string;
  departmentSlug?: string;
  employmentType?: string;
  postedOn?: string;
  deadline?: string;
  qualifications?: string;
  description?: string;
  advert?: string;
  applyMode: "form" | "link";
  applyUrl?: string;
  open: boolean;
}

/** Every opening the CMS lists; `open` is false once the last date to apply has passed. */
export async function getOpenings(): Promise<Opening[]> {
  const rows = await cmsFetch<Row>("job-openings");
  const today = todayIso();
  return rows
    .map((r) => ({
      id: String(r.id),
      title: String(r.title),
      departmentSlug: str(r.departmentSlug),
      employmentType: str(r.employmentType),
      postedOn: str(r.postedOn),
      deadline: str(r.deadline),
      qualifications: str(r.qualifications),
      description: str(r.description),
      advert: cmsAssetUrl(str(r.advertSrc)),
      applyMode: (r.applyMode === "link" ? "link" : "form") as "form" | "link",
      applyUrl: str(r.applyUrl),
      open: !(typeof r.deadline === "string" && r.deadline && r.deadline < today),
    }))
    .sort((a, b) => (b.postedOn ?? "").localeCompare(a.postedOn ?? ""));
}
