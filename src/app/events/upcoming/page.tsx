import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { EventCard } from "@/components/pages/EventCard";
import { FilterChips } from "@/components/pages/FilterChips";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getAllEvents, upcomingOf } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

const path = "/events/upcoming";

export const generateMetadata = () => getSeoMetadata(path);

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const type = one(q.type);
  const upcoming = upcomingOf(await getAllEvents());
  const types = [...new Set(upcoming.map((e) => e.eventType).filter((t): t is string => !!t))].sort();
  const shown = upcoming.filter((e) => !type || e.eventType === type);
  const links: QuickLink[] = getRoutesInGroup("campus", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Events" title={["Upcoming", "Events"]} description="Everything coming up at EIT, in date order." secondaryAction={{ label: "Notices and circulars", href: "/events/notices" }} tone="mist" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "events",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                <div className="mb-8"><FilterChips label="Type" basePath={path} param="type" options={types} current={type} /></div>
                {shown.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((e, i) => <EventCard key={e.id} event={e} index={i} />)}</ul>
                ) : (
                  <SectionNote title="No events are scheduled right now">Check back soon, or see the past events and circulars.</SectionNote>
                )}
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "campus life"]}>
                <QuickLinksGrid links={links} columns={3} />
              </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
