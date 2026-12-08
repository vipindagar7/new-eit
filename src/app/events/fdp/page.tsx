import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { EventCard } from "@/components/pages/EventCard";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { getAllEvents } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";
import { conductedTypeOf } from "@/lib/training";

const path = "/events/fdp";

export const generateMetadata = () =>
  getSeoMetadata(path, {
    title: "Faculty Development Programmes (FDP)",
    description: "Faculty Development Programmes (FDPs) conducted at Echelon Institute of Technology, Faridabad — dates, topics and photos.",
  });

/** Every Faculty Development Programme, newest first. Each card opens the FDP's own event page. */
export default async function Page() {
  const fdps = (await getAllEvents()).filter((e) => conductedTypeOf(e.title) === "FDP").sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        path={path}
        eyebrow="Events"
        title={["Faculty Development", "Programmes"]}
        description="FDPs conducted at EIT for faculty from across institutions — each with its own page, dates and photos."
        secondaryAction={{ label: "All events", href: "/events" }}
        tone="lilac"
      />
      <PageSections
        path={path}
        sections={[
          {
            slug: "fdps",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                {fdps.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{fdps.map((e, i) => <EventCard key={e.id} event={e} index={i} />)}</ul>
                ) : (
                  <SectionNote title="No FDPs listed yet">Faculty Development Programmes will appear here.</SectionNote>
                )}
              </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
