/**
 * Server-only: turns CMS data (and, as a fallback, the data files) into view models for the
 * homepage sections.
 *
 *  - Real data wins. Real now means: a row from the separate eit-cms-portal admin CMS's public
 *    API (src/lib/cms.ts), via CMS_API_URL. If the CMS has no rows for a module (not configured,
 *    unreachable, or genuinely empty) this falls back to the local src/data/** file for that
 *    area (always empty today, kept only as a secondary fallback), and if THAT is also empty and
 *    NEXT_PUBLIC_SAMPLE_CONTENT is on, clearly labelled SAMPLE entries are used instead so the
 *    layout can be reviewed. Otherwise the list stays empty and the section hides itself.
 *  - Every image is checked against /public here, so components never request a file that does
 *    not exist. A CMS-sourced image path follows the same convention as the old sample data (a
 *    path under /public on THIS site) — see cmsImage() in lib/cms.ts.
 *
 * Do not import this file from a Client Component. Every export here is now async (it may do
 * network I/O), so every caller must `await` it — this is a deliberate, site-wide change from
 * the previous all-synchronous version.
 */
import { reportMissing } from "@/lib/missing-data";
import { publicFileExists } from "@/lib/public-files";
import type { ImageAsset, NavItem, NavLink, ResolvedImage } from "@/types";
import type {
  CelebrityView, CentreView, ClubView, EpisodeView, EventView, MomentView, NoticeView, ProjectView, RecruiterView,
  StatView, StoryView, VoiceView,
} from "@/types/sections";
import { SAMPLE_CONTENT } from "./constants";
import { formatDay } from "./dates";
import { cmsAssetUrl, cmsFetch, cmsFetchOne, cmsFetchOneBy, cmsImage } from "./cms";
import { getContactInfo } from "./site-data";
import { resolveFontStack } from "./fonts";
import { getCmsDocumentsByCategory } from "./page-content";
import { centres } from "@/lib/data/centres/centres";
import { programs as programCatalogue } from "@/lib/data/programs/programs";
import { btech as localBtech } from "@/lib/data/programs/btech";
import { mtech as localMtech } from "@/lib/data/programs/mtech";
import { bca as localBca } from "@/lib/data/programs/bca";
import { mca as localMca } from "@/lib/data/programs/mca";
import { bba as localBba } from "@/lib/data/programs/bba";
import { mba as localMba } from "@/lib/data/programs/mba";
import { featuredCentreIds } from "@/lib/data/home/centres";
import { featuredEventIds, eventsSection } from "@/lib/data/home/events";
import { featuredClubIds } from "@/lib/data/home/clubs";
import { featuredEpisodeIds } from "@/lib/data/home/podcasts";
import { featuredProjectIds, studentWorkSection } from "@/lib/data/home/studentWork";
import { featuredRecruiterIds, featuredStatisticIds } from "@/lib/data/home/placements";
import { featuredStoryIds } from "@/lib/data/home/stories";
import { campusMoments } from "@/lib/data/home/campusLife";
import { placementStatistics } from "@/lib/data/placements/statistics";
import { recruiters } from "@/lib/data/placements/recruiters";
import { successStories } from "@/lib/data/placements/successStories";
import { placementProcess } from "@/lib/data/placements/process";
import { placementPolicy } from "@/lib/data/placements/policy";
import { highestPerformers } from "@/lib/data/placements/achievements";
import { alumniRecords, packageLpa } from "@/lib/data/alumni/alumni";
import { placedStudents as placedStudentsSource } from "@/data/placements/placed-students.js";
import { placementGallery } from "@/lib/data/placements/gallery";
import { studentProjects } from "@/lib/data/students/projects";
import { studentTestimonials } from "@/lib/data/students/testimonials";
import { events } from "@/lib/data/events/events";
import { announcements } from "@/lib/data/events/announcements";
import type { Announcement } from "@/lib/data/events/announcements";
import { clubs } from "@/lib/data/clubs/clubs";
import { professionalSocieties } from "@/lib/data/clubs/societies";
import { celebrities } from "@/lib/data/celebrities/celebrities";
import { featuredCelebrityIds } from "@/lib/data/home/celebrities";
import { episodes } from "@/lib/data/podcasts/episodes";
import { speakers } from "@/lib/data/podcasts/speakers";
import { leadershipMessages } from "@/lib/data/about/messages";
import { heroSlides } from "@/lib/data/home/hero";
import type { HeroSlide, ResolvedHeroSlide, TimeTheme } from "@/lib/data/home/hero";
import { departmentMessages } from "@/lib/data/departments/hod-messages";
import { history } from "@/lib/data/about/history";
import { boardOfGovernors } from "@/lib/data/about/governance";
import { approvals } from "@/lib/data/about/approvals";
import { committees } from "@/lib/data/about/committees";
import type { CommitteeSlug } from "@/lib/data/about/committees";
import { mandatoryDisclosure } from "@/lib/data/about/disclosure";
import { placementMessages, studentsSpeak, recruitersSpeak } from "@/lib/data/placements/testimonials";
import { placementMous } from "@/lib/data/placements/mous";
import { placementActivities } from "@/lib/data/placements/activities";
import type { PlacementActivityKind } from "@/lib/data/placements/activities";
import { placementAchievements } from "@/lib/data/placements/achievements";
import { documents } from "@/lib/data/site/documents";
import type { DocumentCategory } from "@/types";
import {
  sampleAnnouncements, sampleApprovals, sampleCelebrities, sampleCentres, sampleClubs, sampleCommittees, sampleEpisodes,
  sampleEvents, sampleBoardOfGovernors, sampleHighestPerformers, sampleHistory, sampleLeadership, sampleMandatoryDisclosure,
  sampleDepartmentMessages, sampleMoments, samplePlacementActivities, samplePlacementGallery, samplePlacementMessages, samplePlacementMous,
  samplePlacementPolicy, samplePlacementProcess, sampleProgramDetails, sampleProjects, sampleRecruiters, sampleRecruitersSpeak,
  sampleSocial, sampleSocieties, sampleSpeakers, sampleStatistics, sampleStories, sampleStudentsSpeak, sampleTestimonials,
  sampleDocumentChecklist, sampleEntranceExams, sampleFeeStructures, sampleAdmissionPolicies, sampleAdmissionProcedure,
  sampleScholarships, sampleAcademicCalendars, sampleCirculars, sampleLibraryResources, sampleJobOpenings, sampleResearchCells,
  sampleRdCommittee, sampleFacultyDevelopmentPrograms, sampleResearchMous, samplePatents, sampleJournalPapers, sampleConferencePapers,
  sampleBooksAndChapters, sampleAntiRaggingPolicy,
} from "@/lib/data/samples";
import type { ProgramDetail, ProgramSlug } from "@/lib/data/programs/programs";
import { socialLinks } from "@/lib/data/site/social";
import { documentChecklist } from "@/lib/data/admissions/checklist";
import { entranceExams } from "@/lib/data/admissions/entranceExams";
import { feeStructures } from "@/lib/data/admissions/fees";
import { admissionPolicies } from "@/lib/data/admissions/policies";
import { admissionProcedure } from "@/lib/data/admissions/procedure";
import { scholarships } from "@/lib/data/admissions/scholarships";
import { academicCalendars } from "@/lib/data/academics/calendar";
import { circulars } from "@/lib/data/academics/circulars";
import { libraryResources } from "@/lib/data/campus/library";
import { antiRaggingPolicy } from "@/lib/data/campus/antiRagging";
import { jobOpenings } from "@/lib/data/careers/openings";
import { researchCells } from "@/lib/data/research/cells";
import type { ResearchCellSlug } from "@/lib/data/research/cells";
import { rdCommittee } from "@/lib/data/research/committee";
import { facultyDevelopmentPrograms } from "@/lib/data/research/fdp";
import { researchMous } from "@/lib/data/research/mous";
import { patents, patents as localPatents } from "@/lib/data/research/patents";
import { journalPapers, conferencePapers, booksAndChapters } from "@/lib/data/research/publications";
import type { Testimonial, LeadershipMessage, GalleryImage, Mou, CommitteeMember } from "@/types";
import type { Center } from "@/lib/data/centres/centres";
import type { Recruiter } from "@/lib/data/placements/recruiters";
import type { StudentProject } from "@/lib/data/students/projects";
import type { EitEvent } from "@/lib/data/events/events";
import type { Club } from "@/lib/data/clubs/clubs";
import type { PodcastSpeaker } from "@/lib/data/podcasts/speakers";
import type { PodcastEpisode } from "@/lib/data/podcasts/episodes";
import type { CampusMoment } from "@/lib/data/home/campusLife";
import type { Celebrity } from "@/lib/data/celebrities/celebrities";
import type { HighestPerformer } from "@/lib/data/placements/achievements";
import type { ProfessionalSociety } from "@/lib/data/clubs/societies";
import type { HistoryMilestone } from "@/lib/data/about/history";
import type { BoardMember } from "@/lib/data/about/governance";
import type { Approval } from "@/lib/data/about/approvals";
import type { Committee } from "@/lib/data/about/committees";
import type { DisclosureItem } from "@/lib/data/about/disclosure";
import type { PlacementActivity } from "@/lib/data/placements/activities";
import type { ChecklistItem } from "@/lib/data/admissions/checklist";
import type { EntranceExam } from "@/lib/data/admissions/entranceExams";
import type { Scholarship } from "@/lib/data/admissions/scholarships";
import type { AcademicCalendarEntry } from "@/lib/data/academics/calendar";
import type { Circular } from "@/lib/data/academics/circulars";
import type { LibraryResource } from "@/lib/data/campus/library";
import type { JobOpening } from "@/lib/data/careers/openings";
import type { ResearchCell } from "@/lib/data/research/cells";
import type { FacultyDevelopmentProgram } from "@/lib/data/research/fdp";
import type { Patent } from "@/lib/data/research/patents";
import type { AdmissionPolicy } from "@/lib/data/admissions/policies";
import type { FeeStructure } from "@/lib/data/admissions/fees";
import type { PolicySection } from "@/lib/data/placements/policy";
import type { Publication } from "@/lib/data/research/publications";

/** The EIT pastels, used in turn as accents when a data entry does not name one. */
const PASTELS = ["#CFE7EC", "#D3E9DC", "#F3C4AA", "#C8A5C9", "#F5ED8F", "#E79BB2", "#DDAFBD", "#E4D3BC"];
const accentAt = (index: number, own?: string) => own ?? PASTELS[index % PASTELS.length];

const exists = publicFileExists;

/**
 * Resolves an image path to something this site can actually render.
 *  1. Already a local file under this site's /public (the old sample-data convention, or a
 *     hand-placed asset) — use it as-is.
 *  2. Not local — it's an image root actually uploaded through the CMS admin's upload control
 *     (POST /api/admin/upload there), stored as a CMS-relative path like "/uploads/xyz.jpg" on
 *     the CMS's own origin, not this site's. Same resolution cmsAssetUrl() already does for Site
 *     Builder block images (see its comment in lib/cms.ts) — rewrite it to the CMS's absolute
 *     URL so the browser loads it straight from there.
 *  3. Neither (no CMS configured, or a bad/placeholder path) — ready: false, and the component
 *     falls back to its initials/placeholder treatment, same as before this function existed.
 * Fixes real CMS-uploaded photos (Chairman/Director, Board of Governors, Celebrities, etc.) not
 * showing on the live site even once their text fields were updating correctly — this function
 * was written back when every image was assumed to already live under this site's own /public.
 */
/** Only these can be a CMS upload: a full web address or an "/uploads/..." path. Any other
 *  site path (like "/images/hero/x.webp") that is missing from /public is a missing file, not a
 *  CMS upload, so it must not be sent to the CMS's address, where it would 404. */
function isCmsUpload(src: string): boolean {
  return /^https?:\/\//i.test(src) || src.startsWith("/uploads/");
}

function resolveImage(image?: ImageAsset): ResolvedImage | undefined {
  if (!image) return undefined;
  if (exists(image.src)) return { src: image.src, alt: image.alt, ready: true };
  const cmsUrl = isCmsUpload(image.src) ? cmsAssetUrl(image.src) : undefined;
  if (cmsUrl) return { src: cmsUrl, alt: image.alt, ready: true };
  reportMissing("Image", image.src);
  return { src: image.src, alt: image.alt, ready: false };
}

/** Same resolution as resolveImage() above, for a hero slide's optional background video: a path
 *  already on this site's own /public resolves as-is, a CMS-uploaded one ("/uploads/videos/…")
 *  resolves against the CMS's own origin, and anything else is reported not-ready so the caller
 *  falls back to the photo — same three-way fallback, just for `video` instead of `image`. */
function resolveVideo(src?: string): { src: string; ready: boolean } | undefined {
  if (!src) return undefined;
  if (exists(src)) return { src, ready: true };
  const cmsUrl = isCmsUpload(src) ? cmsAssetUrl(src) : undefined;
  if (cmsUrl) return { src: cmsUrl, ready: true };
  return { src, ready: false };
}

/** Real list, else the local data file, else the sample list when the review flag is on, else empty. */
function pick<T>(real: T[], local: T[], sample: T[]): T[] {
  if (real.length > 0) return real;
  if (local.length > 0) return local;
  return SAMPLE_CONTENT ? sample : [];
}

/** Real single value, else the local value, else the sample value when the review flag is on, else null. */
function pickOne<T>(real: T | null | undefined, local: T | null | undefined, sample: T): T | null {
  return real ?? local ?? (SAMPLE_CONTENT ? sample : null);
}

/** Applies an optional "featured ids" ordering. An empty id list means keep everything, in data order. */
function featured<T extends { id: string }>(items: T[], ids: string[]): T[] {
  if (ids.length === 0) return items;
  return ids.map((id) => items.find((item) => item.id === id)).filter((item): item is T => Boolean(item));
}

const dateParts = (iso: string) => {
  const date = new Date(`${iso}T00:00:00Z`);
  const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...options }).format(date);
  return {
    day: format({ day: "2-digit" }),
    month: format({ month: "short" }),
    year: format({ year: "numeric" }),
    label: format({ day: "numeric", month: "short", year: "numeric" }),
  };
};

// ---------------------------------------------------------------------------
// Centers, Programs, Research — CMS module field → local type adapters.
// A CMS "group" field (committee/cell members) comes back as rows shaped like the child table
// (parent key, sortOrder, id, …) — stripCommitteeMember keeps only the shape the website types expect.
// ---------------------------------------------------------------------------
// CMS rows are untyped JSON; every field is cast/defaulted individually below, so `any` here
// (not `unknown`) is deliberate.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CmsRow = Record<string, any>;

function stripCommitteeMember(row: CmsRow) {
  return { name: row.name as string, role: row.role as string, designation: row.designation ?? undefined, contact: row.contact ?? undefined };
}

export const centreSlug = (r: CmsRow): string => {
  const given = String(r.slug ?? "").trim();
  if (/^[a-z0-9][a-z0-9-]*$/.test(given)) return given;
  return String(r.name ?? "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};

export async function getCentres(): Promise<CentreView[]> {
  const rows = (await cmsFetch<CmsRow>("centres"))
    .filter((r) => r.visible !== false)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const real = rows.map((r) => {
    const slug = centreSlug(r);
    return { id: r.id as string, name: r.name as string, slug, tagline: (r.tagline || undefined) as string | undefined, badge: (r.badge || undefined) as string | undefined, summary: r.summary as string | undefined, description: r.description as string | undefined, href: ((r.href as string) || (slug ? `/centres/${slug}` : undefined)) as string | undefined, accent: r.accent as string | undefined, image: cmsImage(r, "image") };
  });
  type CentreBase = Center & { slug?: string; tagline?: string; badge?: string; domain?: string; featured?: boolean };
  const base: CentreBase[] = pick<CentreBase>(real as CentreBase[], centres, sampleCentres);
  return featured(base, featuredCentreIds).map((centre, index) => ({
    id: centre.id,
    name: centre.name,
    slug: centre.slug,
    tagline: centre.tagline,
    domain: centre.domain,
    featured: centre.featured,
    badge: centre.badge,
    summary: centre.summary,
    description: centre.description,
    href: centre.comingSoon ? undefined : centre.href,
    accent: accentAt(index, centre.accent),
    image: resolveImage(centre.image),
    logo: centre.logo && publicFileExists(centre.logo) ? centre.logo : undefined,
    comingSoon: centre.comingSoon,
    partner: centre.partner,
    vision: centre.vision,
    closing: centre.closing,
    sections: centre.sections,
  }));
}

/** One centre by the address of its own page (/centres/<slug>), or null. */
export async function getCentreBySlug(slug: string): Promise<CentreView | null> {
  return (await getCentres()).find((c) => c.slug === slug) ?? null;
}

/** A placed student's photo, found by Sr No in public/images/placements/placed-students/ (.webp, .jpg, .jpeg or .png). Missing: logged, placeholder shown. */
function placedPhoto(srNo: number, name: string): ResolvedImage {
  const dir = "/images/placements/placed-students";
  const hit = ["webp", "jpg", "jpeg", "png"].map((ext) => `${dir}/${srNo}.${ext}`).find((src) => exists(src));
  if (hit) return { src: hit, alt: `${name}, placed EIT student`, ready: true };
  reportMissing("Image", `${dir}/${srNo}.webp (${name})`);
  return { src: `${dir}/${srNo}.webp`, alt: `${name}, placed EIT student`, ready: false };
}

export async function getStories(): Promise<StoryView[]> {
  // Closes the CMS gap: fetches the "success-stories" module (src/lib/registry.ts in eit-cms-portal).
  // This is brand-new content (not ported from a pre-existing local file with matching images
  // already placed under this site's /public), so a photo is resolved against the CMS's own
  // origin via cmsAssetUrl — same convention as the Site Builder blocks below — rather than
  // cmsImage()+resolveImage()'s "already on this site" assumption used by the older modules above.
  const rows = await cmsFetch<CmsRow>("success-stories");
  const real: StoryView[] = rows.map((r, index) => {
    const photoUrl = cmsAssetUrl(r.photoSrc);
    return {
      id: r.id,
      name: r.studentName,
      batch: r.batch ?? undefined,
      company: r.company,
      role: r.role ?? undefined,
      story: r.story ?? undefined,
      photo: photoUrl ? { src: photoUrl, alt: r.photoAlt ?? r.studentName, ready: true } : undefined,
      accent: accentAt(index),
    };
  });
  if (real.length > 0) return real;
  return pick(successStories, successStories, sampleStories).map((story, index) => ({
    id: story.id,
    name: story.studentName,
    batch: story.batch,
    company: story.company,
    role: story.role,
    story: story.story,
    photo: story.srNo ? placedPhoto(story.srNo, story.studentName) : resolveImage(story.photo),
    accent: accentAt(index),
  }));
}

export interface PlacedStudentView {
  id: string;
  name: string;
  photo?: { src: string; alt: string; ready?: boolean };
  batch: string;
  programSlug?: string;
  departmentSlug?: string;
  company: string;
  role?: string;
  /** Lakh per annum; absent when the student asked for it not to be shown. */
  packageLpa?: number;
  location?: string;
  offerType?: string;
}

/** Students the CMS allows on the public site (consent given, visible); private fields never arrive. Newest batch first, then highest package. */
export async function getPlacedStudents(): Promise<PlacedStudentView[]> {
  const rows = await cmsFetch<CmsRow>("placed-students");
  if (rows.length === 0 && placedStudentsSource.length > 0) {
    // No CMS: the placed students in src/data/placements/placed-students.js (from PLACED_STUDENTS_DATA.xlsx).
    return (placedStudentsSource as { srNo: number; name: string; programSlug?: string; batch: string; company: string; role?: string | null }[])
      .map((r) => {
        if (!r.role) reportMissing("Placed students", `designation of #${r.srNo} ${r.name}`);
        return { id: `placed-${r.srNo}`, name: r.name, photo: placedPhoto(r.srNo, r.name), batch: r.batch, programSlug: r.programSlug, company: r.company, role: r.role || undefined };
      })
      .sort((a, b) => b.batch.localeCompare(a.batch) || a.name.localeCompare(b.name));
  }
  if (rows.length === 0) {
    // Nothing else: the Alumni Placement Record in src/data (alumni.records).
    return alumniRecords
      .map((r) => ({ id: r.id, name: r.name, batch: r.batch, company: r.company || r.role, role: r.company ? r.role || undefined : undefined, packageLpa: packageLpa(r.package), location: r.location || undefined }))
      .sort((a, b) => b.batch.localeCompare(a.batch) || (b.packageLpa ?? 0) - (a.packageLpa ?? 0) || a.name.localeCompare(b.name));
  }
  return rows
    .map((r) => {
      const photoUrl = cmsAssetUrl(r.photoSrc);
      const pkg = r.packageLpa === null || r.packageLpa === undefined || r.packageLpa === "" ? NaN : Number(r.packageLpa);
      return {
        id: String(r.id),
        name: r.name as string,
        photo: photoUrl ? { src: photoUrl, alt: r.photoAlt || r.name } : undefined,
        batch: String(r.batch),
        programSlug: r.programSlug || undefined,
        departmentSlug: r.departmentSlug || undefined,
        company: r.company as string,
        role: r.role || undefined,
        packageLpa: Number.isFinite(pkg) ? pkg : undefined,
        location: r.location || undefined,
        offerType: r.offerType || undefined,
      };
    })
    .sort((a, b) => b.batch.localeCompare(a.batch) || (b.packageLpa ?? 0) - (a.packageLpa ?? 0) || a.name.localeCompare(b.name));
}

const lpa = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace(/\.?0+$/, "")} LPA`;

/** Headline figures worked out from the placed students of the newest batch. Empty when there are none. */
export function computePlacementStats(students: PlacedStudentView[]): StatView[] {
  if (students.length === 0) return [];
  const batch = students.reduce((max, s) => (s.batch > max ? s.batch : max), "");
  const current = students.filter((s) => s.batch === batch);
  const packages = current.map((s) => s.packageLpa).filter((n): n is number => typeof n === "number");
  const stats: StatView[] = [{ id: "computed-placed", label: "Students placed", value: String(current.length), note: `Batch ${batch}` }];
  if (packages.length > 0) {
    stats.push({ id: "computed-highest", label: "Highest package", value: lpa(Math.max(...packages)), note: `Batch ${batch}` });
    stats.push({ id: "computed-average", label: "Average package", value: lpa(packages.reduce((a, b) => a + b, 0) / packages.length), note: `Batch ${batch}` });
  }
  stats.push({ id: "computed-companies", label: "Recruiting companies", value: String(new Set(current.map((s) => s.company.trim().toLowerCase())).size), note: `Batch ${batch}` });
  return stats;
}

export async function getPlacementStats(): Promise<StatView[]> {
  // Numbers an editor types in (Placement Statistics) are an override and always win. Without them
  // the figures are worked out from the placed students, and only then from the older data files.
  const rows = await cmsFetch<CmsRow>("placement-statistics");
  const real: StatView[] = rows.map((r) => ({ id: r.id, label: r.label, value: r.value, note: r.academicYear ?? r.note ?? undefined }));
  if (real.length > 0) return featured(real, featuredStatisticIds);
  // The headline figures in src/data (placements.statistics) come next: they are the institute's own published numbers.
  const local: StatView[] = placementStatistics.map((stat) => ({ id: stat.id, label: stat.label, value: stat.value, note: stat.academicYear ?? stat.note }));
  if (local.length > 0) return featured(local, featuredStatisticIds);
  const computed = computePlacementStats(await getPlacedStudents());
  if (computed.length > 0) return computed;
  const sample: StatView[] = sampleStatistics.map((stat) => ({ id: stat.id, label: stat.label, value: stat.value, note: stat.academicYear ?? stat.note }));
  return featured(pick<StatView>([], local, sample), featuredStatisticIds);
}

export async function getRecruiters(): Promise<RecruiterView[]> {
  const rows = await cmsFetch<CmsRow>("recruiters");
  const real: Recruiter[] = rows.map((r) => ({ id: r.id, name: r.name, logo: cmsImage(r, "logo") }));
  return featured(pick(real, recruiters, sampleRecruiters), featuredRecruiterIds).map((recruiter) => ({
    id: recruiter.id,
    name: recruiter.name,
    logo: resolveImage(recruiter.logo),
  }));
}

/** Student projects. `homeOnly` keeps just the picks in data/home/studentWork.ts (featuredProjectIds), for the home page. */
export async function getProjects(homeOnly = false): Promise<ProjectView[]> {
  const rows = await cmsFetch<CmsRow>("student-projects");
  const real: StudentProject[] = rows.map((r) => ({ id: r.id, title: r.title, team: r.team ?? [], year: r.year, summary: r.summary, images: (r.images ?? []).map((i: CmsRow) => cmsImage(i, "image")), url: r.url }));
  const all = pick(real, studentProjects, sampleProjects);
  return (homeOnly ? featured(all, featuredProjectIds) : all).map((project, index) => ({
    id: project.id,
    title: project.title,
    team: project.team,
    year: project.year,
    summary: project.summary,
    image: (studentWorkSection as { showImages?: boolean }).showImages ? resolveImage(project.images?.[0]) : undefined,
    url: project.url,
    accent: accentAt(index),
  }));
}

export async function getEvents(limit = 5): Promise<EventView[]> {
  const rows = await cmsFetch<CmsRow>("events");
  const real: EitEvent[] = rows.map((r) => ({ id: r.id, title: r.title, date: r.date, venue: r.venue, summary: r.summary, image: cmsImage(r, "image"), status: (r.statusOverride ?? ((r.endDate ?? r.date) >= new Date().toISOString().slice(0, 10) ? "upcoming" : "past")) as "upcoming" | "past" }));
  const list = featured(pick(real, events, sampleEvents), featuredEventIds);
  const upcoming = list.filter((event) => event.status === "upcoming");
  // Upcoming events soonest first; with none upcoming, the most recent past events.
  return (upcoming.length > 0 ? upcoming.slice().sort((a, b) => a.date.localeCompare(b.date)) : list.slice().sort((a, b) => b.date.localeCompare(a.date)))
    .slice(0, limit)
    .map((event, index) => {
      const parts = dateParts(event.date);
      return {
        id: event.id,
        title: event.title,
        day: parts.day,
        month: parts.month,
        year: parts.year,
        venue: event.venue,
        summary: event.summary,
        image: resolveImage(event.image),
        accent: accentAt(index),
      };
    });
}

/** Notices whose "expires on" day has passed stop showing everywhere. */
const liveNotices = (rows: CmsRow[]) => rows.filter((r) => !(typeof r.expiresOn === "string" && r.expiresOn && r.expiresOn < new Date().toISOString().slice(0, 10)));

/** No departmentSlugs (or an empty list) = institute-wide: shown everywhere a notice board appears. */
const isInstituteWide = (notice: Announcement) => !notice.departmentSlugs || notice.departmentSlugs.length === 0;

/** Institute-wide notices only — for the homepage and /events, which are not department-scoped. */
export async function getNotices(limit = eventsSection.maxNotices): Promise<NoticeView[]> {
  const rows = liveNotices(await cmsFetch<CmsRow>("notices"));
  const real: Announcement[] = rows.map((r) => ({ id: r.id, title: r.title, date: r.date, href: r.href ?? cmsAssetUrl(r.fileSrc) ?? undefined, important: r.important ?? undefined, departmentSlugs: r.departmentSlugs }));
  const pinned = new Set(rows.filter((r) => r.pinned).map((r) => r.id));
  return pick(real, announcements, sampleAnnouncements)
    .filter(isInstituteWide)
    .slice()
    .sort((a, b) => Number(pinned.has(b.id)) - Number(pinned.has(a.id)) || b.date.localeCompare(a.date))
    .slice(0, limit)
    .map((notice) => ({
      id: notice.id,
      title: notice.title,
      dateLabel: dateParts(notice.date).label,
      href: notice.href,
      important: notice.important,
    }));
}

/**
 * A department's own notice board: every institute-wide notice, plus any notice scoped to this
 * department specifically (whether it names one department or several). A notice tagged for a
 * *different* department only never appears here.
 */
export async function getDepartmentNotices(departmentSlug: string, limit = eventsSection.maxNotices): Promise<NoticeView[]> {
  const rows = liveNotices(await cmsFetch<CmsRow>("notices"));
  const real: Announcement[] = rows.map((r) => ({ id: r.id, title: r.title, date: r.date, href: r.href ?? cmsAssetUrl(r.fileSrc) ?? undefined, important: r.important ?? undefined, departmentSlugs: r.departmentSlugs }));
  const pinned = new Set(rows.filter((r) => r.pinned).map((r) => r.id));
  return pick(real, announcements, sampleAnnouncements)
    .filter((notice) => isInstituteWide(notice) || notice.departmentSlugs!.includes(departmentSlug))
    .slice()
    .sort((a, b) => Number(pinned.has(b.id)) - Number(pinned.has(a.id)) || b.date.localeCompare(a.date))
    .slice(0, limit)
    .map((notice) => ({
      id: notice.id,
      title: notice.title,
      dateLabel: dateParts(notice.date).label,
      href: notice.href,
      important: notice.important,
      departmentSlugs: notice.departmentSlugs,
    }));
}

/** A department's HoD message, for its overview page and its "HoD's Message" section page. Null if neither real nor sample content exists for that department. */
export async function getDepartmentMessage(departmentSlug: string) {
  const row = await cmsFetchOne<CmsRow>("department-messages", departmentSlug);
  const real = row?.name ? { id: row.departmentSlug, departmentSlug: row.departmentSlug, name: row.name, designation: row.designation, message: row.message ?? [], photo: cmsImage(row, "photo") } : undefined;
  const local = departmentMessages.find((message) => message.departmentSlug === departmentSlug);
  const sample = sampleDepartmentMessages.find((message) => message.departmentSlug === departmentSlug);
  const message = real ?? local ?? (SAMPLE_CONTENT ? sample : undefined);
  return message ? { ...message, photo: resolveImage(message.photo) } : null;
}

export async function getClubs(): Promise<ClubView[]> {
  const rows = await cmsFetch<CmsRow>("clubs");
  const real: Club[] = rows.map((r) => ({ id: r.id, name: r.name, summary: r.summary, logo: cmsImage(r, "logo"), photo: cmsImage(r, "photo"), href: r.href ?? undefined, foundedOn: r.foundedOn ?? undefined }));
  return featured(pick(real, clubs, sampleClubs), featuredClubIds).map((club, index) => ({
    id: club.id,
    name: club.name,
    summary: club.summary,
    logo: resolveImage(club.logo),
    photo: resolveImage(club.photo),
    href: club.href,
    sinceLabel: club.foundedOn ? `Since ${club.foundedOn.slice(0, 4)}` : undefined,
    tagline: club.tagline,
    coordinator: club.head?.name,
    accent: accentAt(index),
  }));
}

export async function getEpisodes(): Promise<EpisodeView[]> {
  const speakerRows = await cmsFetch<CmsRow>("podcast-speakers");
  const realSpeakers: PodcastSpeaker[] = speakerRows.map((r) => ({ id: r.id, name: r.name, designation: r.designation, organisation: r.organisation, photo: cmsImage(r, "photo") }));
  const people = pick(realSpeakers, speakers, sampleSpeakers);

  const episodeRows = await cmsFetch<CmsRow>("podcast-episodes");
  const realEpisodes: PodcastEpisode[] = episodeRows.map((r) => ({ id: r.id, title: r.title, speakerIds: r.speakerIds ?? [], date: r.date, duration: r.duration, summary: r.summary, cover: cmsImage(r, "cover"), embedUrl: r.embedUrl }));

  return featured(pick(realEpisodes, episodes, sampleEpisodes), featuredEpisodeIds).map((episode, index) => ({
    id: episode.id,
    title: episode.title,
    speakers: episode.speakerIds
      .map((id: string) => people.find((person: PodcastSpeaker) => person.id === id))
      .filter((person): person is NonNullable<typeof person> => Boolean(person))
      .map((person: PodcastSpeaker) => person.name),
    dateLabel: episode.date ? dateParts(episode.date).label : undefined,
    duration: episode.duration,
    summary: episode.summary,
    cover: resolveImage(episode.cover),
    url: episode.embedUrl,
    accent: accentAt(index),
  }));
}

export async function getCampusMoments(): Promise<MomentView[]> {
  const rows = await cmsFetch<CmsRow>("campus-moments");
  const real: CampusMoment[] = rows.map((r) => ({ id: r.id, title: r.title, caption: r.caption, image: cmsImage(r, "image") as ImageAsset }));
  return pick(real, campusMoments, sampleMoments).map((moment, index) => ({
    id: moment.id,
    title: moment.title,
    caption: moment.caption,
    image: resolveImage(moment.image) as ResolvedImage,
    accent: accentAt(index),
  }));
}

export async function getVoices(): Promise<VoiceView[]> {
  const rows = await cmsFetch<CmsRow>("student-voices");
  const real: Testimonial[] = rows.map((r) => ({ id: r.id, name: r.name, designation: r.designation, batch: r.batch, quote: r.quote, photo: cmsImage(r, "photo") }));
  return featured(pick(real, studentTestimonials, sampleTestimonials), featuredStoryIds).map((voice, index) => ({
    id: voice.id,
    name: voice.name,
    designation: [voice.designation, voice.batch].filter(Boolean).join(", ") || undefined,
    quote: voice.quote,
    photo: resolveImage(voice.photo),
    accent: accentAt(index),
  }));
}

export async function getSocialLinks() {
  const rows = await cmsFetch<CmsRow>("social-links");
  const real = rows.filter((r) => r.href).map((r) => ({ platform: r.platform, href: r.href }));
  return pick(real, socialLinks, sampleSocial);
}

export async function getCelebrities(): Promise<CelebrityView[]> {
  const rows = await cmsFetch<CmsRow>("celebrities");
  const real: Celebrity[] = rows.map((r) => ({ id: r.id, name: r.name, role: r.role, category: r.category, bio: r.bio, href: r.href, visitDate: r.visitDate ?? undefined, photo: cmsImage(r, "photo") }));
  return featured(pick(real, celebrities, sampleCelebrities), featuredCelebrityIds).map((person, index) => ({
    id: person.id,
    name: person.name,
    role: person.role,
    category: person.category,
    bio: person.bio,
    href: person.href,
    photo: resolveImage(person.photo),
    visitLabel: person.visitDate ? `Visited ${formatDay(person.visitDate)}` : undefined,
    accent: accentAt(index),
  }));
}

/** Chairman's and Director's messages, for the About page. */
export async function getLeadershipMessages() {
  const chairman = await cmsFetchOne<CmsRow>("leadership-messages", "chairman");
  const director = await cmsFetchOne<CmsRow>("leadership-messages", "director");
  const real: LeadershipMessage[] = [chairman, director]
    .filter((r): r is CmsRow => Boolean(r?.name))
    .map((r) => ({ id: r.id, name: r.name, designation: r.designation, message: r.message ?? [], photo: cmsImage(r, "photo") }));
  return pick(real, leadershipMessages, sampleLeadership).map((message) => ({ ...message, photo: resolveImage(message.photo) }));
}

/** Numbered steps for the Placement Process page. */
export async function getPlacementProcess() {
  const rows = await cmsFetch<CmsRow>("placement-process");
  const real = rows.map((r) => ({ id: r.id, title: r.title, description: r.description }));
  return pick(real, placementProcess, samplePlacementProcess);
}

/** Policy sections for the Placement Policy page. */
export async function getPlacementPolicy() {
  const rows = await cmsFetch<CmsRow>("placement-policy");
  const real: PolicySection[] = rows.map((r) => ({ heading: r.heading, body: r.body ?? [] }));
  return pick(real, placementPolicy, samplePlacementPolicy);
}

export async function getHighestPerformers() {
  const rows = await cmsFetch<CmsRow>("highest-performers");
  const real: HighestPerformer[] = rows.map((r) => ({ id: r.id, name: r.name, company: r.company, batch: r.batch, department: r.department, photo: cmsImage(r, "photo") }));
  return pick(real, highestPerformers, sampleHighestPerformers).map((performer, index) => ({
    ...performer,
    photo: resolveImage(performer.photo),
    accent: accentAt(index),
  }));
}

export async function getPlacementGallery() {
  const rows = await cmsFetch<CmsRow>("placement-gallery");
  const real: GalleryImage[] = rows.map((r) => ({ image: cmsImage(r, "image") as ImageAsset, caption: r.caption, year: r.year ?? undefined }));
  return pick(real, placementGallery, samplePlacementGallery).map((entry) => ({ ...entry, image: resolveImage(entry.image) as ResolvedImage }));
}

export async function getProfessionalSocieties() {
  const rows = await cmsFetch<CmsRow>("professional-societies");
  const real: ProfessionalSociety[] = rows.map((r) => ({ id: r.id, name: r.name, summary: r.summary, logo: cmsImage(r, "logo") }));
  return pick(real, professionalSocieties, sampleSocieties).map((society, index) => ({
    ...society,
    logo: resolveImage(society.logo),
    accent: accentAt(index),
  }));
}

/** Institutional history milestones (2007–present), for the About page timeline. Sorted by year. */
export async function getHistory() {
  const rows = await cmsFetch<CmsRow>("history");
  const real: HistoryMilestone[] = rows.map((r) => ({ id: r.id, year: r.year, title: r.title, description: r.description }));
  return [...pick(real, history, sampleHistory)].sort((a, b) => a.year.localeCompare(b.year));
}

/** Board of Governors members (CMS collection "governing-body"), for the About and Board of Governors pages. */
export async function getBoardOfGovernors() {
  const rows = await cmsFetch<CmsRow>("governing-body");
  const real: BoardMember[] = rows.map((r) => ({ id: r.id, name: r.name, role: r.role, organisation: r.organisation ?? undefined, photo: cmsImage(r, "photo") }));
  return pick(real, boardOfGovernors, sampleBoardOfGovernors).map((member) => ({ ...member, photo: resolveImage(member.photo) }));
}

/** Approvals & affiliations list (structured entries), for the About page. */
export async function getApprovals() {
  const rows = await cmsFetch<CmsRow>("approvals-affiliations");
  const real: Approval[] = rows.map((r) => ({ id: r.id, authority: r.authority, title: r.title, academicYear: r.academicYear }));
  return pick(real, approvals, sampleApprovals);
}

/** A named statutory committee (IQAC, Grievance Redressal, Internal Committee & Women Cell, SC/ST Cell, NBA/NAAC). */
export async function getCommittee(slug: CommitteeSlug) {
  const row = await cmsFetchOne<CmsRow>("committees", slug);
  const real: Committee | undefined = row?.name ? { slug: row.slug as CommitteeSlug, name: row.name, description: row.description, members: (row.members ?? []).map(stripCommitteeMember) } : undefined;
  const local = committees.find((committee) => committee.slug === slug);
  return pickOne(real, local, sampleCommittees.find((committee) => committee.slug === slug)!);
}

/** Mandatory disclosure line items, for the About page. */
export async function getMandatoryDisclosure() {
  const rows = await cmsFetch<CmsRow>("mandatory-disclosure");
  const real: DisclosureItem[] = rows.map((r) => ({ id: r.id, title: r.title, documentId: r.documentId ?? undefined, href: r.href ?? undefined }));
  return pick(real, mandatoryDisclosure, sampleMandatoryDisclosure);
}

/** Message from the HoD and Career Development and Outreach Division office. */
export async function getPlacementMessages() {
  const row = await cmsFetchOne<CmsRow>("placement-message", "hod-tp");
  const real: LeadershipMessage[] = row?.name ? [{ id: row.id, name: row.name, designation: row.designation, message: row.message ?? [], photo: cmsImage(row, "photo") }] : [];
  return pick(real, placementMessages, samplePlacementMessages).map((message) => ({ ...message, photo: resolveImage(message.photo) }));
}

export async function getStudentsSpeak() {
  const rows = await cmsFetch<CmsRow>("students-speak");
  const real: Testimonial[] = rows.map((r) => ({ id: r.id, name: r.name, designation: r.designation, batch: r.batch, quote: r.quote, photo: cmsImage(r, "photo") }));
  return pick(real, studentsSpeak, sampleStudentsSpeak).map((entry) => ({ ...entry, photo: resolveImage(entry.photo) }));
}

export async function getRecruitersSpeak() {
  const rows = await cmsFetch<CmsRow>("recruiters-speak");
  const real: Testimonial[] = rows.map((r) => ({ id: r.id, name: r.name, designation: r.designation, organisation: r.organisation, quote: r.quote, photo: cmsImage(r, "photo") }));
  return pick(real, recruitersSpeak, sampleRecruitersSpeak).map((entry) => ({ ...entry, photo: resolveImage(entry.photo) }));
}

export async function getPlacementMous() {
  const rows = await cmsFetch<CmsRow>("placement-mous");
  const real: Mou[] = rows.map((r) => ({ id: r.id, organisation: r.organisation, purpose: r.purpose, signedOn: r.signedOn, documentId: r.documentId ?? undefined, logo: cmsImage(r, "logo") }));
  return pick(real, placementMous, samplePlacementMous).map((mou) => ({ ...mou, logo: resolveImage(mou.logo) }));
}

export async function getPlacementActivities(kind: PlacementActivityKind) {
  const rows = await cmsFetch<CmsRow>("placement-activities", { kind });
  const real: PlacementActivity[] = rows.map((r) => ({ id: r.id, kind: r.kind, title: r.title, date: r.date, description: r.description, images: (r.images ?? []).map((i: CmsRow) => cmsImage(i, "image")) }));
  const local = placementActivities.filter((activity) => activity.kind === kind);
  const sample = samplePlacementActivities.filter((activity) => activity.kind === kind);
  const source = pick(real, local, sample);
  return source.map((activity) => ({ ...activity, images: activity.images?.map((image: ImageAsset) => resolveImage(image)) }));
}

export async function getPlacementAchievements() {
  // No sample fallback existed for this before (the website always showed the real list, empty
  // or not) — unchanged aside from now reading that "real" list from the CMS first.
  const rows = await cmsFetch<CmsRow>("placement-achievements");
  if (rows.length > 0) return rows.map((r) => ({ id: r.id, title: r.title, description: r.description, academicYear: r.academicYear }));
  return placementAchievements;
}

/** A program's extended detail (duration, eligibility, specialisations, career paths) for its own page. `local` is that slug's data/programs/<slug>.ts value. */
export async function getProgramDetail(slug: ProgramSlug, local: ProgramDetail | null) {
  const row = await cmsFetchOne<CmsRow>("program-details", slug);
  if (row?.duration || row?.summary || row?.eligibility?.length || row?.specialisations?.length || row?.careerPaths?.length) {
    return { ...local, slug, duration: row.duration, summary: row.summary, eligibility: row.eligibility ?? [], specialisations: row.specialisations ?? [], careerPaths: row.careerPaths ?? [] } as ProgramDetail;
  }
  if (local) return local;
  return SAMPLE_CONTENT ? ({ ...sampleProgramDetails[slug] } as unknown as ProgramDetail) : null;
}

/** A program as its own page shows it: catalogue entry (built-in or added in the CMS) plus its extended detail. */
export interface ProgramView extends ProgramDetail {
  seats?: string;
  intakeNote?: string;
  /** True when the program exists only in the CMS (no built-in catalogue entry or photograph). */
  cmsOnly: boolean;
}

const localProgramDetails: Record<string, ProgramDetail | null> = { btech: localBtech, mtech: localMtech, bca: localBca, mca: localMca, bba: localBba, mba: localMba };

/** Programs added in the CMS (Programs) that the built-in catalogue does not have. */
export async function getCmsOnlyPrograms(): Promise<ProgramView[]> {
  const rows = await cmsFetch<CmsRow>("programs-ref");
  return rows
    .filter((r) => /^[a-z0-9][a-z0-9-]*$/.test(String(r.slug ?? "")) && !programCatalogue.some((p) => p.slug === r.slug))
    .map((r) => ({
      slug: r.slug as ProgramDetail["slug"],
      name: r.name,
      fullName: r.fullName || r.name,
      level: r.level === "postgraduate" ? "postgraduate" : "undergraduate",
      category: r.level === "postgraduate" ? "Postgraduate" : "Undergraduate",
      icon: "graduation-cap",
      accent: "#CFE7EC",
      cmsOnly: true,
    }));
}

/** One program by slug for /programs/<slug>, or null when neither the catalogue nor the CMS has it. */
export async function getProgramView(slug: string): Promise<ProgramView | null> {
  const builtIn = programCatalogue.find((p) => p.slug === slug);
  const base: ProgramView | undefined = builtIn ? { ...builtIn, cmsOnly: false } : (await getCmsOnlyPrograms()).find((p) => p.slug === slug);
  if (!base) return null;
  const detail = builtIn ? await getProgramDetail(builtIn.slug, localProgramDetails[slug] ?? null) : null;
  const row = await cmsFetchOne<CmsRow>("program-details", slug);
  const merged: ProgramView = { ...base, ...(detail ?? {}), cmsOnly: base.cmsOnly };
  if (!builtIn && row) {
    Object.assign(merged, { duration: row.duration || undefined, summary: row.summary || undefined, eligibility: row.eligibility ?? [], specialisations: row.specialisations ?? [], careerPaths: row.careerPaths ?? [] });
  }
  merged.seats = row?.seats || undefined;
  merged.intakeNote = row?.intakeNote || undefined;
  return merged;
}

/** Real, previously-registered documents (PDFs) in a category, e.g. the institute's approval letters. Unrelated to the CMS migration — these come from the legacy-site redirect data, not sample content. */
export async function getDocumentsByCategory(category: DocumentCategory) {
  // Documents added in the CMS come first (newest first), then the registered legacy ones; a title already listed is not repeated.
  const fromCms = await getCmsDocumentsByCategory(category);
  const seen = new Set(fromCms.map((d) => d.title.trim().toLowerCase()));
  return [...fromCms, ...documents.filter((document) => document.category === category && !seen.has(document.title.trim().toLowerCase()))];
}

/** Required/optional documents for the admission document checklist. */
/** Rows tagged for one admission session show only in that session; untagged rows show in every session. With no session key nothing is hidden. */
function forSession<T extends { sessionKey?: string | null }>(rows: T[], key?: string): T[] {
  return rows.filter((r) => !r.sessionKey || !key || r.sessionKey === key);
}

export async function getDocumentChecklist(sessionKey?: string) {
  const rows = forSession(await cmsFetch<CmsRow>("document-checklist"), sessionKey);
  const real: ChecklistItem[] = rows.map((r) => ({ id: r.id, label: r.label, required: Boolean(r.required), note: r.note ?? undefined }));
  return pick(real, documentChecklist, sampleDocumentChecklist);
}

/** All listed entrance exams (e.g. IPU CET). */
export async function getEntranceExams() {
  const rows = await cmsFetch<CmsRow>("entrance-exams");
  const real: EntranceExam[] = rows.map((r) => ({ id: r.id, name: r.name, description: r.description, href: r.href }));
  return pick(real, entranceExams, sampleEntranceExams);
}

/** A single entrance exam by id, for its own page (e.g. "ipu-cet"). */
export async function getEntranceExam(id: string) {
  const row = await cmsFetchOne<CmsRow>("entrance-exams", id);
  const real: EntranceExam | undefined = row?.name ? { id: row.id, name: row.name, description: row.description, href: row.href } : undefined;
  const local = entranceExams.find((exam) => exam.id === id);
  const sample = sampleEntranceExams.find((exam) => exam.id === id);
  return pickOne(real, local, sample!);
}

/** Program-wise fee structures, for the Fee Structure page. */
export async function getFeeStructures(sessionKey?: string) {
  const rows = forSession(await cmsFetch<CmsRow>("fee-structures"), sessionKey);
  const real: FeeStructure[] = rows.map((r) => ({ id: r.id, programSlug: r.programSlug, academicYear: r.academicYear, lines: (r.lines ?? []).map((l: CmsRow) => ({ label: l.label, amount: l.amount ?? undefined })) }));
  return pick(real, feeStructures, sampleFeeStructures);
}

export interface FeeTable {
  id: string;
  title: string;
  captionHtml?: string;
  programSlug: string;
  sessionKey: string;
  columns: string[];
  rows: string[][];
}

/** Fee tables built in the CMS (Tables) for one admission session: a table counts as a fee table when it has both a program and that session. */
export async function getFeeTables(sessionKey?: string): Promise<FeeTable[]> {
  if (!sessionKey) return [];
  const rows = await cmsFetch<CmsRow>("info-tables");
  return rows
    .filter((r) => r.visible !== false && r.programSlug && r.sessionKey === sessionKey && r.data?.columns?.length)
    .map((r) => ({ id: String(r.slug), title: r.title, captionHtml: r.caption || undefined, programSlug: r.programSlug, sessionKey: r.sessionKey, columns: r.data.columns, rows: r.data.rows ?? [] }));
}

/** A named admission policy ("refund-policy" or "fee-reimbursement"), for its own page. */
export async function getAdmissionPolicy(slug: "refund-policy" | "fee-reimbursement") {
  const row = await cmsFetchOne<CmsRow>("admission-policies", slug);
  const real: AdmissionPolicy | undefined = row?.title ? { slug, title: row.title, sections: (row.sections ?? []).map((s: CmsRow) => ({ heading: s.heading, body: s.body ?? [] })) } : undefined;
  const local = admissionPolicies.find((policy) => policy.slug === slug);
  const sample = sampleAdmissionPolicies.find((policy) => policy.slug === slug);
  return pickOne(real, local, sample!);
}

/** Numbered steps for the Admission Procedure page. */
export async function getAdmissionProcedure(sessionKey?: string) {
  const rows = forSession(await cmsFetch<CmsRow>("admission-procedure"), sessionKey);
  const real = rows.map((r) => ({ id: r.id, title: r.title, description: r.description }));
  return pick(real, admissionProcedure, sampleAdmissionProcedure);
}

/** Scholarships available to students, for the Scholarships page. */
export async function getScholarships(sessionKey?: string) {
  const rows = forSession(await cmsFetch<CmsRow>("scholarships"), sessionKey);
  const real: Scholarship[] = rows.map((r) => ({ id: r.id, name: r.name, provider: r.provider, eligibility: r.eligibility, description: r.description, href: r.href }));
  return pick(real, scholarships, sampleScholarships);
}

/** Structured academic calendar entries. The actual PDFs live in data/site/documents.ts under the "calendars" category. */
export async function getAcademicCalendars() {
  const rows = await cmsFetch<CmsRow>("academic-calendars");
  const real: AcademicCalendarEntry[] = rows.map((r) => ({ id: r.id, title: r.title, term: r.term, documentId: r.documentId ?? undefined }));
  return pick(real, academicCalendars, sampleAcademicCalendars);
}

/** Circulars issued by the institute, for the Circulars page. Sorted newest first. */
export async function getCirculars() {
  const rows = await cmsFetch<CmsRow>("circulars");
  const real: Circular[] = rows.map((r) => ({ id: r.id, title: r.title, date: r.date, documentId: r.documentId ?? undefined, href: r.href ?? undefined }));
  return [...pick(real, circulars, sampleCirculars)]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((circular) => ({ ...circular, dateLabel: dateParts(circular.date).label }));
}

/** Resources available at the library, for the Library page. */
export async function getLibraryResources() {
  const rows = await cmsFetch<CmsRow>("library-resources");
  const real: LibraryResource[] = rows.map((r) => ({ id: r.id, title: r.title, description: r.description, href: r.href }));
  return pick(real, libraryResources, sampleLibraryResources);
}

/** Policy sections for the Anti-Ragging page. */
export async function getAntiRaggingPolicy() {
  const rows = await cmsFetch<CmsRow>("anti-ragging-policy");
  const real: PolicySection[] = rows.map((r) => ({ heading: r.heading, body: r.body ?? [] }));
  return pick(real, antiRaggingPolicy, sampleAntiRaggingPolicy);
}

/** Open positions, for the Careers page. */
export async function getJobOpenings() {
  const rows = await cmsFetch<CmsRow>("job-openings");
  const real: JobOpening[] = rows.map((r) => ({ id: r.id, title: r.title, departmentSlug: r.departmentSlug ?? undefined, employmentType: r.employmentType, postedOn: r.postedOn, description: r.description, applyUrl: r.applyUrl }));
  return pick(real, jobOpenings, sampleJobOpenings);
}

/** A named research cell (IIC, EDC or IPR), for its own page. */
export async function getResearchCell(slug: ResearchCellSlug) {
  const row = await cmsFetchOne<CmsRow>("research-cells", slug);
  const real: ResearchCell | undefined = row?.name ? { slug: row.slug as ResearchCellSlug, name: row.name, about: row.about, members: (row.members ?? []).map(stripCommitteeMember), sections: row.sections ?? undefined, documents: row.documents ?? undefined, links: row.links ?? undefined } : undefined;
  const local = researchCells.find((cell) => cell.slug === slug);
  return pickOne(real, local, sampleResearchCells.find((cell) => cell.slug === slug)!);
}

/** The R&D Committee's member list, for its own page. */
export async function getRdCommittee() {
  const rows = await cmsFetch<CmsRow>("rd-committee");
  const real: CommitteeMember[] = rows.map(stripCommitteeMember);
  return pick(real, rdCommittee, sampleRdCommittee);
}

/** Faculty Development Programs conducted/attended, for the FDP page. */
/** Uploaded PDFs by document id, for rows that point at one (FDP certificates, MoU copies, papers). Only available files with a usable URL. */
async function documentFiles(): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  for (const d of await cmsFetch<CmsRow>("documents")) {
    const url = cmsAssetUrl(d.file);
    if (d.available && url) map.set(String(d.id), url);
  }
  return map;
}

export async function getFacultyDevelopmentPrograms() {
  const rows = await cmsFetch<CmsRow>("faculty-development-programs");
  const files = rows.some((r) => r.documentId) ? await documentFiles() : new Map<string, string>();
  const real: (FacultyDevelopmentProgram & { fileUrl?: string })[] = rows.map((r) => ({ id: r.id, title: r.title, date: r.date, organiser: r.organiser, description: r.description, url: r.url ?? undefined, fileUrl: r.documentId ? files.get(String(r.documentId)) : undefined }));
  return pick<FacultyDevelopmentProgram & { fileUrl?: string }>(real, facultyDevelopmentPrograms, sampleFacultyDevelopmentPrograms);
}

/** MOUs signed for research and academic collaboration, for the Research MOUs page. */
export async function getResearchMous() {
  const rows = await cmsFetch<CmsRow>("research-mous");
  const files = rows.some((r) => r.documentId) ? await documentFiles() : new Map<string, string>();
  const real: (Mou & { fileUrl?: string })[] = rows.map((r) => ({ id: r.id, organisation: r.organisation, purpose: r.purpose, signedOn: r.signedOn, documentId: r.documentId ?? undefined, logo: cmsImage(r, "logo"), fileUrl: r.documentId ? files.get(String(r.documentId)) : undefined }));
  return pick<Mou & { fileUrl?: string }>(real, researchMous, sampleResearchMous).map((mou) => ({ ...mou, logo: resolveImage(mou.logo) }));
}

/** Patents filed/granted, for the Patents page. */
export async function getPatents() {
  const rows = await cmsFetch<CmsRow>("patents");
  const real: Patent[] = rows.map((r) => ({ id: r.id, title: r.title, inventors: r.inventors ?? [], status: r.status, applicationNumber: r.applicationNumber ?? undefined, year: r.year, country: r.country ?? undefined, filedOn: r.filedOn ?? undefined, publishedOn: r.publishedOn ?? undefined, grantedOn: r.grantedOn ?? undefined }));
  return pick(real, patents, samplePatents);
}

/** Maps publication rows from the CMS, resolving each row's optional uploaded PDF (Documents) once for the whole list. */
async function toPublications(rows: CmsRow[], withDepartment = false): Promise<Publication[]> {
  const needsFiles = rows.some((r) => r.documentId);
  const files = new Map<string, string>();
  if (needsFiles) {
    for (const d of await cmsFetch<CmsRow>("documents")) {
      const url = cmsAssetUrl(d.file);
      if (d.available && url) files.set(String(d.id), url);
    }
  }
  return rows.map((r) => ({
    id: r.id,
    kind: r.kind,
    title: r.title,
    authors: r.authors ?? [],
    venue: r.venue,
    year: r.year,
    ...(withDepartment ? { departmentSlug: r.departmentSlug ?? undefined } : {}),
    url: r.url,
    doi: r.doi || undefined,
    fileUrl: r.documentId ? files.get(String(r.documentId)) : undefined,
    yearLabel: r.yearLabel || undefined,
    issn: r.issn || undefined,
    isbn: r.isbn || undefined,
    ugcCare: r.ugcCare || undefined,
  }));
}

/** Journal papers, optionally filtered to one department (for its per-department page). */
export async function getJournalPapers(departmentSlug?: string) {
  const rows = await cmsFetch<CmsRow>("publications", { kind: "journal" });
  const real = await toPublications(rows, true);
  const list = pick(real, journalPapers, sampleJournalPapers);
  return departmentSlug ? list.filter((paper) => paper.departmentSlug === departmentSlug) : list;
}

/** Conference papers, for the Conference Papers page. */
export async function getConferencePapers() {
  const rows = await cmsFetch<CmsRow>("publications", { kind: "conference" });
  return pick(await toPublications(rows), conferencePapers, sampleConferencePapers);
}

/** Books and book chapters, for the Books page. */
export async function getBooksAndChapters() {
  const [books, chapters] = await Promise.all([cmsFetch<CmsRow>("publications", { kind: "book" }), cmsFetch<CmsRow>("publications", { kind: "book-chapter" })]);
  return pick(await toPublications([...books, ...chapters]), booksAndChapters, sampleBooksAndChapters);
}

/* -------------------------------------------------------------------------------------------- *
 * Site Builder — CMS-authored pages and navigation (src/app/[...slug]/page.tsx and the header/
 * footer below). Everything here is strictly additive: there is no local/sample fallback,
 * because this is brand-new content with nothing to fall back to. When the CMS has no rows the
 * nav functions return [] and getCmsPage returns null, so a site with none of this configured
 * renders byte-for-byte as it did before this feature existed.
 * -------------------------------------------------------------------------------------------- */

export type CmsBlock = {
  id: number;
  blockType: "hero" | "richText" | "imageText" | "cardGrid" | "gallery" | "cta" | "embed";
  sortOrder: number;
  heading?: string | null;
  subheading?: string | null;
  /** Paragraphs, already parsed from the richtext column's JSON. */
  body: string[];
  /** Resolved against the CMS's own origin (see cmsAssetUrl) — undefined if unset. */
  imageUrl?: string;
  imageAlt?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  /** Parsed card/gallery items — see parseCmsBlockItems. */
  items: CmsBlockItem[];
  embedUrl?: string | null;
};

export type CmsPage = {
  id: number;
  slug: string;
  title: string;
  themeOverrides?: string | null;
  blocks: CmsBlock[];
};

/** One CMS-authored card/gallery item, parsed from a block's "Title | Image URL | Link URL" lines. */
export type CmsBlockItem = { title: string; image?: string; href?: string };

/** Parses a cardGrid/gallery block's itemsJson textarea (one item per line) defensively — a
 *  malformed or blank line is just skipped rather than breaking the page. Image URLs are resolved
 *  against the CMS's own origin the same way a block's main image is (see cmsAssetUrl). */
function parseCmsBlockItems(itemsJson: string | null | undefined): CmsBlockItem[] {
  if (!itemsJson) return [];
  const items: CmsBlockItem[] = [];
  for (const rawLine of itemsJson.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    const [title, image, href] = line.split("|").map((part) => part?.trim());
    if (!title) continue;
    items.push({ title, image: cmsAssetUrl(image), href: href || undefined });
  }
  return items;
}

/** Shared by getCmsPage() below and getHomepageSections()'s "custom" rows — both are a parent row
 *  with a "blocks" group field hydrated the same generic way by the CMS's repo.ts, just from two
 *  different child tables (page_blocks vs. homepage_section_blocks) with an identical shape. */
function mapCmsBlocks(rawBlocks: unknown): CmsBlock[] {
  return (Array.isArray(rawBlocks) ? (rawBlocks as CmsRow[]) : [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((b) => ({
      id: b.id,
      blockType: b.blockType,
      sortOrder: b.sortOrder ?? 0,
      heading: b.heading,
      subheading: b.subheading,
      body: Array.isArray(b.body) ? b.body : [],
      imageUrl: cmsAssetUrl(b.imageSrc),
      imageAlt: b.imageAlt,
      ctaLabel: b.ctaLabel,
      ctaHref: b.ctaHref,
      items: parseCmsBlockItems(b.itemsJson),
      embedUrl: b.embedUrl,
    }));
}

/** A CMS-authored page by its URL path ("" for the homepage), for the catch-all route. Returns
 *  null if there's no CMS page at that path (including when the CMS itself is unreachable), so
 *  the route can 404 exactly like any unknown path. */
export async function getCmsPage(slug: string): Promise<CmsPage | null> {
  const row = await cmsFetchOneBy<CmsRow>("pages", { slug });
  if (!row) return null;
  return { id: row.id, slug: row.slug ?? "", title: row.title, themeOverrides: row.themeOverrides, blocks: mapCmsBlocks(row.blocks) };
}

export type CmsSeoSettings = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImageUrl?: string;
  noIndex: boolean;
  canonical?: string;
  /** Custom JSON-LD text, replacing the automatic structured data for this page. */
  schemaJson?: string;
};

/** SEO overrides for a page path ("/", "/about", …), from the CMS's seo-settings module. null if
 *  nothing is set for that path — the caller falls back to a generated title/description. */
export async function getCmsSeoSettings(pagePath: string): Promise<CmsSeoSettings | null> {
  const rows = await cmsFetch<CmsRow>("seo-settings", { pagePath });
  const row = rows[0];
  if (!row) return null;
  return { metaTitle: row.metaTitle, metaDescription: row.metaDescription, ogImageUrl: cmsAssetUrl(row.ogImage), noIndex: Boolean(row.noIndex), canonical: row.canonical || undefined, schemaJson: row.schemaJson || undefined };
}

type CmsNavRow = {
  id: number;
  location: "primary" | "footer";
  label: string;
  linkType: "page" | "external";
  pageId: number | null;
  href: string | null;
  openInNewTab: boolean;
  parentId: number | null;
  sortOrder: number;
};

type CmsPageRef = { id: number; slug: string };

function resolveCmsNavHref(row: CmsNavRow, pageSlugById: Map<number, string>): string | null {
  if (row.linkType === "external") return row.href && row.href.trim().length > 0 ? row.href : null;
  if (row.pageId == null) return null;
  const slug = pageSlugById.get(row.pageId);
  if (slug === undefined) return null;
  return slug === "" ? "/" : `/${slug}`;
}

/** Shared resolution for both nav locations: flat CMS rows -> one level of parent/child nesting,
 *  with "page" links resolved to a URL via the pages module's id->slug map. A row that can't be
 *  resolved (its target page was deleted, or an external link left blank) is dropped rather than
 *  rendered as a dead link. */
async function getCmsNavTree(location: "primary" | "footer"): Promise<{ items: NavItem[]; links: NavLink[] }> {
  const [navRows, pageRows] = await Promise.all([cmsFetch<CmsNavRow>("navigation", { location }), cmsFetch<CmsPageRef>("pages")]);
  if (navRows.length === 0) return { items: [], links: [] };

  const pageSlugById = new Map(pageRows.map((p) => [p.id, p.slug ?? ""]));
  const sorted = [...navRows].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const toLink = (row: CmsNavRow): NavLink | null => {
    const href = resolveCmsNavHref(row, pageSlugById);
    return href ? { label: row.label, href, external: row.linkType === "external" } : null;
  };

  const items: NavItem[] = [];
  const links: NavLink[] = [];
  for (const row of sorted.filter((r) => r.parentId == null)) {
    const top = toLink(row);
    if (!top) continue;
    links.push(top);
    const children = sorted
      .filter((r) => r.parentId === row.id)
      .map(toLink)
      .filter((l): l is NavLink => l !== null);
    items.push(children.length > 0 ? { ...top, sections: [{ links: children }] } : top);
  }
  return { items, links };
}

/** Extra top-level items for the desktop bar + mobile drawer, appended after the hand-built
 *  mainNav/menuNav (see src/components/layout/Navbar.tsx) — never replacing or reordering them. */
export async function getPrimaryNavExtra(): Promise<NavItem[]> {
  return (await getCmsNavTree("primary")).items;
}

/** Extra links for a "More" footer column, appended after the hand-built footerColumns (see
 *  src/components/layout/SiteFooter.tsx). */
export async function getFooterNavExtra(): Promise<NavLink[]> {
  return (await getCmsNavTree("footer")).links;
}

export type FloatingButtonIcon = "whatsapp" | "phone" | "chat" | "mail" | "arrowUp" | "link";
export type FloatingButtonAction = "link" | "whatsapp" | "call" | "scrollTop" | "anchor";

export type FloatingButton = {
  id: number;
  label: string;
  icon: FloatingButtonIcon;
  actionType: FloatingButtonAction;
  value: string | null;
  position: "bottom-right" | "bottom-left";
  /** "pill" shows the label as visible text next to the icon (a sticky Apply button). */
  style: "icon" | "pill";
  /** Page paths the button shows on, one per line; empty = every page. */
  pages?: string;
  sortOrder: number;
};

type CmsFloatingButtonRow = {
  id: number;
  label: string;
  icon: FloatingButtonIcon;
  actionType: FloatingButtonAction;
  value: string | null;
  position: "bottom-right" | "bottom-left";
  style?: "icon" | "pill";
  pages?: string | null;
  visible: boolean;
  sortOrder: number;
};

/** Fixed, always-on-screen buttons (WhatsApp, call, back-to-top, …), CMS-managed via the
 *  "floating-buttons" module — see src/components/layout/FloatingButtons.tsx for the renderer.
 *  Deliberately only ever returns visible rows, sorted for a stable stacking order; an empty
 *  array (no CMS, no rows, all hidden) renders nothing, same as before this module existed. */
export async function getFloatingButtons(): Promise<FloatingButton[]> {
  const rows = await cmsFetch<CmsFloatingButtonRow>("floating-buttons");
  // A call or WhatsApp button left empty uses the number from Contact Details, so there is one place to edit it.
  const contact = rows.some((r) => !r.value && (r.actionType === "call" || r.actionType === "whatsapp")) ? await getContactInfo() : null;
  const fill = (r: CmsFloatingButtonRow) => r.value || (r.actionType === "call" ? contact?.phone : r.actionType === "whatsapp" ? contact?.whatsapp : undefined) || r.value;
  return rows
    .filter((r) => r.visible !== false)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((r) => ({ id: r.id, label: r.label, icon: r.icon, actionType: r.actionType, value: fill(r), position: r.position, style: r.style === "pill" ? "pill" : "icon", pages: r.pages ?? undefined, sortOrder: r.sortOrder ?? 0 }));
}

/** The homepage hero carousel's slides, CMS-managed via the "hero-slides" module — previously a
 *  fixed local array (data/home/hero.ts), now editable (including the photo and an optional
 *  looping background video) from the CMS with no redeploy. Real wins over local, same as
 *  everywhere else; an empty `real` (CMS down, not configured, or genuinely no rows yet) keeps
 *  the original 4 local slides exactly as before.
 *  Deliberately NOT routed through lib/assets.ts's `exists()`-only resolveImage pattern that
 *  broke CMS-uploaded photos elsewhere — this reuses the same CMS-aware resolveImage()/
 *  resolveVideo() below for both the photo and the video. */
export async function getHeroSlides(): Promise<ResolvedHeroSlide[]> {
  const rows = await cmsFetch<CmsRow>("hero-slides");
  const real: HeroSlide[] = rows
    .filter((r): r is CmsRow & { title: string } => Boolean(r.title))
    .map((r) => ({
      id: r.id,
      timeTheme: (r.timeTheme ?? "morning") as TimeTheme,
      label: r.label ?? "",
      caption: r.caption ?? undefined,
      image: r.imageSrc ?? "",
      imageAlt: r.imageAlt ?? "",
      video: r.videoSrc ?? undefined,
      eyebrow: r.eyebrow ?? undefined,
      title: r.title,
      description: r.description ?? undefined,
      primaryAction: r.primaryActionLabel && r.primaryActionHref ? { label: r.primaryActionLabel, href: r.primaryActionHref } : undefined,
      secondaryAction: r.secondaryActionLabel && r.secondaryActionHref ? { label: r.secondaryActionLabel, href: r.secondaryActionHref } : undefined,
    }));

  const slides = real.length > 0 ? real : heroSlides;
  return slides.map((slide) => {
    const resolved = resolveImage({ src: slide.image, alt: slide.imageAlt });
    const resolvedVideo = resolveVideo(slide.video);
    return {
      ...slide,
      image: resolved?.src ?? slide.image,
      imageAlt: resolved?.alt ?? slide.imageAlt,
      imageReady: resolved?.ready ?? false,
      video: resolvedVideo?.src ?? slide.video,
      videoReady: resolvedVideo?.ready ?? false,
    };
  });
}

export type HomepageSectionConfig = {
  slug: string;
  enabled: boolean;
  sortOrder: number;
  /** "builtin" = one of the 13 original, hand-built sections in page.tsx's own `sections` list
   *  (the only kind that could ever exist before this field was added, so it's also the fallback
   *  for a row with no `kind` at all). "custom" = admin-added, with no matching hand-built
   *  component — page.tsx renders its `blocks` inline via CustomSection instead. */
  kind: "builtin" | "custom";
  label: string;
  blocks: CmsBlock[];
};

/** Which of the homepage's sections show, and in what order — CMS-managed via the
 *  "homepage-sections" module. Missing/unreachable CMS = every built-in section stays visible in
 *  its original code order and no custom section exists (fail open, same convention as every
 *  other cmsFetch call here): page.tsx falls back to `enabled ?? true` and `sortOrder ?? 0` per
 *  slug for its 13 built-in sections, so a half-configured or down CMS never hides the homepage's
 *  own content — it just means no custom section renders either. */
export async function getHomepageSections(): Promise<HomepageSectionConfig[]> {
  const rows = await cmsFetch<CmsRow>("homepage-sections");
  return rows
    .filter((r): r is CmsRow & { slug: string } => Boolean(r.slug))
    .map((r) => ({
      slug: r.slug,
      enabled: r.enabled !== false,
      sortOrder: r.sortOrder ?? 0,
      kind: r.kind === "custom" ? "custom" : "builtin",
      label: r.label ?? r.slug,
      blocks: mapCmsBlocks(r.blocks),
    }));
}

export type SiteTheme = {
  primaryColor?: string;
  accentColor?: string;
  radius?: string;
  fontStack?: string;
};

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const RADIUS_RE = /^-?\d*\.?\d+(rem|px|em)$/;

/** Site-wide theme overrides (colors, corner roundness, typeface preset), CMS-managed via the
 *  singleton "site-theme" module — see app/layout.tsx, which turns this into inline CSS custom
 *  property overrides on <html>. Every field is independently optional: a blank/missing/invalid
 *  value here becomes `undefined`, and layout.tsx only sets the CSS variables it actually has a
 *  value for, leaving globals.css's own defaults in charge of everything else. Fails open the
 *  same way every other cmsFetch call in this file does — no CMS, no row, or a down CMS all mean
 *  "use the site's original design", never a broken or blank page. */
export async function getSiteTheme(): Promise<SiteTheme> {
  const row = await cmsFetchOne<CmsRow>("site-theme", "default");
  if (!row) return {};
  const primaryColor = typeof row.primaryColor === "string" && HEX_COLOR_RE.test(row.primaryColor) ? row.primaryColor : undefined;
  const accentColor = typeof row.accentColor === "string" && HEX_COLOR_RE.test(row.accentColor) ? row.accentColor : undefined;
  const radius = typeof row.radius === "string" && RADIUS_RE.test(row.radius) ? row.radius : undefined;
  const fontStack = typeof row.fontStack === "string" ? resolveFontStack(row.fontStack) : undefined;
  return { primaryColor, accentColor, radius, fontStack };
}

export interface ResearchTotals {
  journal: number;
  conference: number;
  books: number;
  patents: number;
  mous: number;
  fdp: number;
  grants: number;
  projects: number;
}

/** Counts for the Research page, worked out from what has been entered (nothing is typed in twice). */
export async function getResearchTotals(): Promise<ResearchTotals> {
  const [pubs, patents, mous, fdp, grants, projects] = await Promise.all([
    cmsFetch<CmsRow>("publications"),
    cmsFetch<CmsRow>("patents"),
    cmsFetch<CmsRow>("research-mous"),
    cmsFetch<CmsRow>("faculty-development-programs"),
    cmsFetch<CmsRow>("research-grants"),
    cmsFetch<CmsRow>("research-projects"),
  ]);
  const kind = (k: string[]) => pubs.filter((p) => k.includes(p.kind)).length;
  // Without CMS rows, count the local src/data lists so the numbers match what the pages show.
  const or = (cms: number, local: number) => (cms > 0 ? cms : local);
  return {
    journal: or(kind(["journal"]), journalPapers.length),
    conference: or(kind(["conference"]), conferencePapers.length),
    books: or(kind(["book", "book-chapter"]), booksAndChapters.length),
    patents: or(patents.length, localPatents.length),
    mous: or(mous.length, researchMous.length),
    fdp: or(fdp.length, facultyDevelopmentPrograms.length),
    grants: grants.length,
    projects: projects.length,
  };
}

export interface ResearchGrantView {
  id: string;
  title: string;
  agency?: string;
  amount?: string;
  year?: number;
  investigator?: string;
  status?: string;
  summary?: string;
}

export async function getResearchGrants(): Promise<ResearchGrantView[]> {
  const rows = await cmsFetch<CmsRow>("research-grants");
  return rows.map((r) => ({ id: String(r.id), title: r.title, agency: r.agency || undefined, amount: r.amount || undefined, year: r.year ?? undefined, investigator: r.investigator || undefined, status: r.status || undefined, summary: r.summary || undefined })).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}

export interface ResearchProjectView {
  id: string;
  title: string;
  investigators?: string;
  startYear?: number;
  status?: string;
  summary?: string;
}

export async function getResearchProjects(): Promise<ResearchProjectView[]> {
  const rows = await cmsFetch<CmsRow>("research-projects");
  return rows.map((r) => ({ id: String(r.id), title: r.title, investigators: r.investigators || undefined, startYear: r.startYear ?? undefined, status: r.status || undefined, summary: r.summary || undefined })).sort((a, b) => (b.startYear ?? 0) - (a.startYear ?? 0));
}

/* ---------- Professional Development Division (Centers → PDD) ---------- */

/** The PDD overview and its head's message, with the head's photo resolved (initials when missing). */
export async function getPddDivision() {
  const { pddDivision } = await import("@/lib/data/pdd/pdd");
  return { ...pddDivision, head: { ...pddDivision.head, photo: resolveImage(pddDivision.head.photo) } };
}

/* ---------- Club pages (/clubs/<slug>) ---------- */

/** One club in full — head's message (photo resolved), sub-societies, activities, achievements and upcoming plans. */
export async function getClubDetail(slug: string) {
  const [{ clubs: allClubs, clubsUpcoming }, { clubActivities }] = await Promise.all([import("@/lib/data/clubs/clubs"), import("@/lib/data/clubs/activities")]);
  const index = allClubs.findIndex((c) => c.slug === slug);
  if (index < 0) return null;
  const club = allClubs[index];
  return {
    ...club,
    accent: accentAt(index),
    logo: resolveImage(club.logo),
    photo: resolveImage(club.photo),
    head: club.head ? { ...club.head, photo: resolveImage(club.head.photo) } : undefined,
    activities: clubActivities.filter((a) => a.clubId === club.id),
    upcoming: clubsUpcoming.find((u) => u.clubId === club.id)?.items,
    others: allClubs.filter((c) => c.slug && c.slug !== slug).map((c) => ({ slug: c.slug as string, name: c.name, tagline: c.tagline })),
  };
}
