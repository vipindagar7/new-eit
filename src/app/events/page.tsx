import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { Countdown } from "@/components/pages/Countdown";
import { EventCalendar } from "@/components/pages/EventCalendar";
import { EventCard } from "@/components/pages/EventCard";
import { FilterChips } from "@/components/pages/FilterChips";
import { PageHero } from "@/components/pages/PageHero";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { eventsSection } from "@/lib/data/home/events";
import { getNotices } from "@/lib/content";
import { formatRange } from "@/lib/dates";
import { countdownEvent, getAllEvents, pastOf, upcomingOf } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

const path = "/events";

export const generateMetadata = () => getSeoMetadata(path);

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const type = one(q.type);
  const year = one(q.year);
  const all = await getAllEvents();
  // With nothing scheduled yet, the hub shows the most recent past events instead of an empty list.
  const upcomingOnly = upcomingOf(all);
  const upcoming = upcomingOnly.length > 0 ? upcomingOnly : pastOf(all);
  const next = countdownEvent(all);
  const types = [...new Set(upcoming.map((e) => e.eventType).filter((t): t is string => !!t))].sort();
  const years = [...new Set(upcoming.map((e) => String(e.year)))].sort();
  const shown = upcoming.filter((e) => (!type || e.eventType === type) && (!year || String(e.year) === year));
  const notices = await getNotices(5);

  return (
    <>
      <PageHero
        path={path}
        eyebrow={eventsSection.eyebrow}
        title={eventsSection.title}
        description={eventsSection.description}
        primaryAction={{ label: "Past events", href: "/events/archive" }}
        secondaryAction={{ label: "Notices and circulars", href: "/events/notices" }}
        tone="mist"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "next-big-event",
            node: next && (
              <PageSection name="default" bg="navy" eyebrow="Next big event" title={[next.title]}>
                <div data-anim="row" className="flex flex-wrap items-center justify-between gap-8">
                  <div>
                    <p className="text-lg font-semibold">{formatRange(next.date, next.endDate)}</p>
                    {next.venue && <p className="text-white/80">{next.venue}</p>}
                    <Link href={`/events/${next.slug}`} className="mt-5 inline-flex rounded-md bg-card px-6 py-3 text-sm font-semibold text-primary hover:bg-eit-mist">
                      Details{next.registrationMode !== "none" ? " and registration" : ""}
                    </Link>
                  </div>
                  <Countdown date={next.date} endDate={next.endDate} />
                </div>
              </PageSection>
            ),
          },
          {
            slug: "upcoming-events",
            node: (
              <PageSection name="default" eyebrow="Calendar" title={upcomingOnly.length > 0 ? ["Upcoming", "events"] : ["Recent", "events"]} shell={{ group: "campus", label: "Campus Life sections" }}>
                <div className="mb-8 space-y-3">
                  <FilterChips label="Type" basePath={path} param="type" options={types} current={type} keep={{ year }} />
                  <FilterChips label="Year" basePath={path} param="year" options={years} current={year} keep={{ type }} />
                </div>
                {shown.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {shown.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
                  </ul>
                ) : (
                  <SectionNote title="No events match">
                    {upcoming.length === 0 ? "Nothing is scheduled right now. See the past events or notices." : "Try another type or year."}
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "calendar-view",
            node: upcoming.length > 0 && (
              <PageSection name="default" bg="surface" eyebrow="Calendar view" title={["Month", "by month"]}>
                <EventCalendar events={upcoming.map((e) => ({ slug: e.slug, title: e.title, date: e.date, endDate: e.endDate }))} />
              </PageSection>
            ),
          },
          {
            slug: "latest-notices",
            node: (
              <PageSection name="default" eyebrow="Notices" title={["Latest", "circulars"]}>
                {notices.length > 0 ? (
                  <ol className="divide-y divide-primary/10 border-y border-primary/10">
                    {notices.map((n) => (
                      <li key={n.id} data-anim="row" className="flex flex-wrap items-center justify-between gap-3 py-4">
                        <p className="text-base font-medium text-primary">
                          {n.important && <span className="mr-2 rounded-full bg-eit-rose/30 px-2.5 py-0.5 text-xs font-bold">New</span>}
                          {n.title}
                        </p>
                        <p className="shrink-0 text-sm text-muted-foreground">{n.dateLabel}</p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <SectionNote title="No circulars published yet">Notices will be listed here as they are issued.</SectionNote>
                )}
                <Link href="/events/notices" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                  <CalendarDays aria-hidden className="size-4" /> All notices and circulars
                </Link>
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
