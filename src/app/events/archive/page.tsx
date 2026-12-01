import Link from "next/link";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { EventCard } from "@/components/pages/EventCard";
import { FilterChips } from "@/components/pages/FilterChips";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { getAllEvents, pastOf } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

const path = "/events/archive";

export const generateMetadata = () => getSeoMetadata(path);

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const type = one(q.type);
  const year = one(q.year);
  const past = pastOf(await getAllEvents());
  const types = [...new Set(past.map((e) => e.eventType).filter((t): t is string => !!t))].sort();
  const years = [...new Set(past.map((e) => String(e.year)))].sort().reverse();
  const shown = past.filter((e) => (!type || e.eventType === type) && (!year || String(e.year) === year));
  const byYear = [...new Set(shown.map((e) => e.year))].sort((a, b) => b - a);

  return (
    <>
      <PageHero path={path} eyebrow="Events" title={["Past", "Events"]} description="Events we have held, year by year, with photos and documents." secondaryAction={{ label: "Upcoming events", href: "/events/upcoming" }} tone="mist" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "archive",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                <div className="mb-10 space-y-3">
                  <FilterChips label="Type" basePath={path} param="type" options={types} current={type} keep={{ year }} />
                  <FilterChips label="Year" basePath={path} param="year" options={years} current={year} keep={{ type }} />
                </div>
                {byYear.length === 0 ? (
                  <SectionNote title="No past events yet">Events move here by themselves once their date has passed.</SectionNote>
                ) : (
                  <div className="space-y-14">
                    {byYear.map((y) => (
                      <div key={y}>
                        <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-primary">{y}</h2>
                        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                          {shown.filter((e) => e.year === y).map((e, i) => <EventCard key={e.id} event={e} index={i} />)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-10 text-sm text-muted-foreground">
                  Looking for photos? Browse the <Link href="/gallery" className="font-semibold text-primary underline underline-offset-4">gallery</Link>.
                </p>
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
