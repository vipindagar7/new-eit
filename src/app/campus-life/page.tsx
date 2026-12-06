import Link from "next/link";
import { Lens } from "@/components/ui/Lens";
import { ArrowRight, Bus, Dumbbell, Home, Utensils, View } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage } from "@/components/home/SmartImage";
import { AlbumGrid } from "@/components/pages/AlbumGrid";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { RichHtml } from "@/components/ui/RichHtml";
import { campusLifeSection } from "@/lib/data/home/campusLife";
import { getCampusMoments } from "@/lib/content";
import { FACILITY_SECTIONS, getFacilities } from "@/lib/campus";
import { getGalleries, groupAlbums, toResolved } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site-data";

import { campusIntro } from "@/lib/data/campus/library";
const path = "/campus-life";

export const generateMetadata = () => getSeoMetadata(path);

const FACILITY_ICONS = { hostel: Home, transport: Bus, cafeteria: Utensils, sports: Dumbbell } as const;

export default async function Page() {
  const [moments, facilities, albums, settings] = await Promise.all([getCampusMoments(), getFacilities(), getGalleries(), getSiteSettings()]);
  const intro = settings.campusIntro ?? campusIntro?.text ?? campusLifeSection.description;
  const groups = groupAlbums(albums);

  return (
    <>
      <PageHero path={path} eyebrow={campusLifeSection.eyebrow} title={campusLifeSection.title} description={intro} tone="blush" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "spirit",
            node: campusIntro && (
              <PageSection name="default" bg="parchment">
                <figure data-anim="card" className="mx-auto max-w-4xl text-center">
                  <blockquote className="text-2xl leading-snug font-bold tracking-tight text-primary sm:text-3xl">“{campusIntro.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">— {campusIntro.quoteBy}</figcaption>
                </figure>
                <div className="mt-12 grid gap-5 lg:grid-cols-2">
                  <div data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-7">
                    <h3 className="text-xl font-extrabold tracking-tight text-primary">Sankalp student societies</h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{campusIntro.societies}</p>
                    <Link href="/clubs" className="mt-4 inline-block text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">Explore the clubs</Link>
                  </div>
                  <div data-anim="card" className="light-ctx rounded-2xl bg-eit-blush-soft p-7 text-primary">
                    <h3 className="text-xl font-extrabold tracking-tight">{campusIntro.starNight.title}</h3>
                    <p className="mt-3 text-base leading-relaxed opacity-80">{campusIntro.starNight.text}</p>
                    <p className="mt-3 text-sm font-semibold">{campusIntro.starNight.performers}</p>
                  </div>
                </div>
                <p className="mt-10 text-center text-lg font-semibold text-primary italic">“{campusIntro.tagline}”</p>
              </PageSection>
            ),
          },
          {
            slug: "moments",
            node: (
              <PageSection name="default">
                {moments.length > 0 ? (
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {moments.map((moment) => (
                      <li key={moment.id} data-anim="card" className="relative aspect-[3/4] overflow-hidden rounded-xl [container-type:inline-size]">
                        <Lens className="absolute inset-0"><SmartImage image={moment.image} accent={moment.accent} sizes="(min-width: 1024px) 24vw, 45vw" /></Lens>
                        {(moment.title || moment.caption) && (
                          <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-primary/80 to-transparent p-3 text-white">
                            <p className="text-sm font-semibold">{moment.title}</p>
                            {moment.caption && <p className="text-xs text-white/80">{moment.caption}</p>}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <SectionNote title="Campus photographs are being added">Moments from campus life will appear here once supplied.</SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "facilities",
            node:
              facilities.length > 0 && (
                <PageSection name="default" bg="surface" eyebrow="On campus" title={["Where students", "live and eat"]}>
                  <div className="space-y-14">
                    {FACILITY_SECTIONS.map((section) => {
                      const items = facilities.filter((f) => f.category === section.key);
                      if (items.length === 0) return null;
                      const Icon = FACILITY_ICONS[section.key as keyof typeof FACILITY_ICONS];
                      return (
                        <div key={section.key} id={section.key}>
                          <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-primary">
                            {Icon && <Icon aria-hidden className="size-5 text-eit-accent" />}
                            {section.title}
                          </h3>
                          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((item) => (
                              <li key={item.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                                {item.image && (
                                  <div className="relative aspect-[16/10] [container-type:inline-size]">
                                    <Lens className="absolute inset-0"><SmartImage image={toResolved(item.image)} accent="#CFE7EC" sizes="(min-width: 1024px) 30vw, 90vw" /></Lens>
                                  </div>
                                )}
                                <div className="p-5">
                                  <p className="text-base font-semibold text-primary">{item.name}</p>
                                  <RichHtml html={item.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                                  {item.href && (
                                    <Link href={item.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                                      Learn more
                                    </Link>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </PageSection>
              ),
          },
          {
            slug: "virtual-tour",
            node:
              settings.virtualTourUrl && (
                <PageSection name="default" bg="navy" eyebrow="Virtual tour" title={["Walk the campus", "from anywhere"]}>
                  <a href={settings.virtualTourUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-md bg-card px-6 py-3 text-sm font-semibold text-primary hover:bg-eit-mist">
                    <View aria-hidden className="size-5" />
                    Start the virtual tour
                  </a>
                </PageSection>
              ),
          },
          {
            slug: "gallery",
            node:
              groups.length > 0 && (
                <PageSection name="default" eyebrow="Gallery" title={["Campus in", "pictures"]}>
                  <AlbumGrid groups={groups} limitPerGroup={4} />
                  <Link href="/gallery" className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    The whole gallery
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </PageSection>
              ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Beyond the", "classroom"]}>
                <SectionPageShell group="campus" label="Campus Life sections">
                  <QuickLinksGrid
                    links={[
                      { href: "/clubs", label: "Clubs & Activities", description: "Where students lead, create and compete." },
                      { href: "/events", label: "Events & Notifications", description: "What's happening at EIT." },
                      { href: "/student-work", label: "Student Work", description: "Projects from classrooms, labs and clubs." },
                      { href: "/podcasts", label: "Podcasts & Talks", description: "Conversations worth hearing." },
                      { href: "/celebrities", label: "Celebrity Corner", description: "Chief guests and speakers who visited." },
                      { href: "/alumni", label: "Alumni", description: "Graduates, batch by batch." },
                      { href: "/campus-life/library", label: "Library", description: "Resources and reading spaces on campus." },
                      { href: "/gallery", label: "Gallery", description: "Photographs from events across the years." },
                    ]}
                    columns={2}
                  />
                </SectionPageShell>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
