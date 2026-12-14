import { VideoTestimonialsSection } from "@/components/home/VideoTestimonialsSection";
import { getEmptyPages } from "@/lib/empty-pages";
import { Fragment, type ReactNode } from "react";
import { AdmissionsCta } from "@/components/home/AdmissionsCta";
import { CampusLifeSection } from "@/components/home/CampusLifeSection";
import { CelebritySection } from "@/components/home/CelebritySection";
import { CentresSection } from "@/components/home/CentresSection";
import { ClubsSection } from "@/components/home/ClubsSection";
import { CustomSection } from "@/components/home/CustomSection";
import { EventsSection } from "@/components/home/EventsSection";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeSnapItem, HomeSnapMode } from "@/components/home/HomeSnapItem";
import { TrainingShowcase } from "@/components/home/TrainingShowcase";
import { PlacementsSection } from "@/components/home/PlacementsSection";
import { PodcastsSection } from "@/components/home/PodcastsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { StudentWorkSection } from "@/components/home/StudentWorkSection";
import { WhyEitSection } from "@/components/home/WhyEitSection";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { PromoBanner } from "@/components/home/PromoBanner";
import { SectionBackground } from "@/components/pages/PageSections";
import { getPrograms } from "@/lib/assets";
import { getPageSectionConfigs } from "@/lib/page-config";
import { formatDate, getActivePromos, getAdmissionsStatus } from "@/lib/promos";
import {
  getCampusMoments, getCelebrities, getCentres, getClubs, getEpisodes, getEvents, getHeroSlides, getHomepageSections, getNotices,
  getPlacementStats, getProjects, getRecruiters, getStories,
} from "@/lib/content";
import { PageSchema } from "@/components/seo/PageSchema";
import { placementHighlights as placementHighlightsData } from "@/data/home/placement-highlights";
import { getSeoMetadata } from "@/lib/seo";
import { getTrainingGroups } from "@/lib/training";
import { partnerLogoMap } from "@/lib/partners";
import { centres as allCentres } from "@/lib/data/centres/centres";

/** Partner logos for every provider the home Training section can show. */
const trainingLogos = () =>
  partnerLogoMap([...getTrainingGroups().flatMap((g) => g.items.map((t) => t.provider)), ...allCentres.map((c) => c.partner)]);

/** The home page shows the labs flagged `featured` in src/data (the Magnificent 07); with none flagged, the first seven. */
const homeCentres = <T extends { featured?: boolean }>(all: T[]) => {
  const flagged = all.filter((c) => c.featured);
  return (flagged.length > 0 ? flagged : all).slice(0, 7);
};

export const generateMetadata = () => getSeoMetadata("/");

/**
 * Home. Each built-in section below is tagged with the slug CMS-managed via the
 * "homepage-sections" module (root: Admin -> Homepage Sections, in eit-cms-portal) controls —
 * turning one off there hides it here, and its sortOrder decides the order they render in. This
 * list is still every section that's ever existed on the homepage, in their original order,
 * which is exactly what renders when the CMS has no rows yet or is unreachable
 * (getHomepageSections() fails open — see lib/content.ts). A section's own content-fetch
 * (getEvents(), getClubs(), etc.) is unaffected either way: disabling a section here only hides
 * it, it never touches the underlying content.
 *
 * A homepage-sections row that is NOT one of these 13 fixed slugs is a "custom" section — added
 * straight from the CMS, with its own ordered content blocks and no matching component here —
 * rendered via CustomSection and slotted in among the built-in sections at its own sortOrder,
 * exactly like any of them.
 */
export default async function Page() {
  const empty = await getEmptyPages();
  // Backgrounds and alternate layouts per section come from Site Builder -> Page Sections (page path "/"); order and visibility stay with Homepage Sections.
  const pageConfigs = await getPageSectionConfigs("/");
  const promos = await getActivePromos();
  const admissions = await getAdmissionsStatus();
  const admissionsLine = admissions.live
    ? `${admissions.live.name} admissions are open until ${formatDate(admissions.live.endDate)}`
    : admissions.next
      ? `${admissions.next.name} admissions open on ${formatDate(admissions.next.startDate)}`
      : undefined;
  const sections: { slug: string; node: ReactNode }[] = [
    { slug: "hero", node: <HomeIntro slides={(await getHeroSlides()).map((sl) => ({ ...sl, primaryAction: sl.primaryAction && !empty.has(sl.primaryAction.href) ? sl.primaryAction : undefined, secondaryAction: sl.secondaryAction && !empty.has(sl.secondaryAction.href) ? sl.secondaryAction : undefined }))} /> },
    { slug: "centres", node: <CentresSection centres={homeCentres(await getCentres())} variant={pageConfigs.get("centres")?.variant === "grid" ? "grid" : "ring"} /> },
    { slug: "why-eit", node: <WhyEitSection variant={pageConfigs.get("why-eit")?.variant} /> },
    { slug: "workflow", node: <WorkflowSection /> },
    { slug: "programs", node: <ProgramsSection programs={getPrograms()} /> },
    { slug: "placements", node: <PlacementsSection stories={await getStories()} stats={await getPlacementStats()} recruiters={await getRecruiters()} highlights={placementHighlightsData} hidden={[...empty]} /> },
    { slug: "training", node: <TrainingShowcase groups={getTrainingGroups()} logos={trainingLogos()} /> },
    { slug: "student-work", node: <StudentWorkSection projects={await getProjects(true)} /> },
    { slug: "events", node: <EventsSection events={await getEvents()} notices={await getNotices()} /> },
    { slug: "clubs", node: <ClubsSection clubs={await getClubs()} /> },
    { slug: "podcasts", node: <PodcastsSection episodes={await getEpisodes()} /> },
    { slug: "celebrities", node: <CelebritySection people={await getCelebrities()} /> },
    { slug: "campus-life", node: <CampusLifeSection moments={await getCampusMoments()} /> },
    // "Stories That Inspire" (voices) is replaced on the home page by the video testimonials below; VoicesSection stays in the codebase.
    { slug: "video-testimonials", node: <VideoTestimonialsSection /> },
    { slug: "admissions-cta", node: <AdmissionsCta statusLine={admissionsLine} hidden={[...empty]} /> },
  ];

  const sectionConfigs = await getHomepageSections();
  const config = new Map(sectionConfigs.map((c) => [c.slug, c]));
  const builtinSlugs = new Set(sections.map((s) => s.slug));
  const customSections = sectionConfigs
    .filter((c) => c.kind === "custom" && !builtinSlugs.has(c.slug))
    .map((c) => ({ slug: c.slug, node: <CustomSection slug={c.slug} blocks={c.blocks} /> }));

  // A built-in section the CMS has no row for yet (for example one added after the CMS database was
  // created) keeps its place in the list above: it takes the order of the nearest earlier section
  // that does have a row, so it never jumps to the top.
  const order = new Map<string, number>();
  let lastKnown = 0;
  for (const { slug } of sections) {
    const own = config.get(slug)?.sortOrder;
    if (own !== undefined) lastKnown = own;
    order.set(slug, own ?? lastKnown + 0.5);
  }
  const orderOf = (slug: string) => order.get(slug) ?? config.get(slug)?.sortOrder ?? 0;
  const visible = [...sections, ...customSections]
    .filter(({ slug }) => config.get(slug)?.enabled ?? true)
    .sort((a, b) => orderOf(a.slug) - orderOf(b.slug));

  // Promo banners (Root, Site Builder -> Promo Banners): "top" goes right after the hero, "middle"
  // halfway down the page, "bottom" at the end.
  const promoAt = (placement: string) => promos.filter((p) => p.placement === placement).map((p) => <PromoBanner key={p.id} promo={p} />);
  const middle = Math.max(1, Math.floor(visible.length / 2));

  return (
    <>
      <PageSchema path="/" />
      <HomeSnapMode />
      {visible.map(({ slug, node }, index) => (
        <Fragment key={slug}>
          {/* The hero renders its own two one-screen items (hero + About); every other section is one screen. */}
          {slug === "hero" ? (
            node
          ) : (
            <HomeSnapItem>
              <SectionBackground config={pageConfigs.get(slug)}>{node}</SectionBackground>
            </HomeSnapItem>
          )}
          {index === 0 && promoAt("home-top")}
          {index === middle - 1 && index !== 0 && promoAt("home-middle")}
        </Fragment>
      ))}
      {visible.length === 1 && promoAt("home-middle")}
      {promoAt("home-bottom")}
    </>
  );
}
