import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { AcademicCalendarView } from "@/components/pages/AcademicCalendarView";
import { DocumentList } from "@/components/pages/DocumentList";
import { academicCalendar, currentSessionId } from "@/lib/data/academics/academic-calendar";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getAcademicCalendars, getDocumentsByCategory } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/academics/calendar";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const calendars = await getAcademicCalendars();
  const calendarDocuments = await getDocumentsByCategory("calendars");
  const links: QuickLink[] = getRoutesInGroup("academics", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Academics" title={["Academic", "Calendar"]} description="Semester schedules, examinations, holidays and events — view by month or download the PDF." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "calendars",
            node: (
              <PageSection name="default">
                <SectionPageShell group="academics" label="Academics sections">
                  <div className="space-y-16">
                    {academicCalendar.sessions.length > 0 ? (
                      <AcademicCalendarView sessions={academicCalendar.sessions} initialId={currentSessionId(academicCalendar.sessions)} note={academicCalendar.note} />
                    ) : (
                      calendars.length > 0 && (
                        <ul className="grid gap-5 sm:grid-cols-2">
                          {calendars.map((entry) => (
                            <li key={entry.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                              <p className="text-base font-semibold text-primary">{entry.title}</p>
                              <p className="mt-1 text-sm text-muted-foreground">{entry.term}</p>
                            </li>
                          ))}
                        </ul>
                      )
                    )}

                    {calendarDocuments.length > 0 && (
                      <div>
                        <h3 className="mb-6 text-xl font-bold text-primary">More calendar documents</h3>
                        <DocumentList documents={calendarDocuments} />
                      </div>
                    )}

                    <PageContentBlocks path={path} />
                  </div>
                </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "academics"]}>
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
