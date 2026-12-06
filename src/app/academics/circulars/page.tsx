import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DocumentList } from "@/components/pages/DocumentList";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getCirculars, getDocumentsByCategory } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/academics/circulars";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const circulars = await getCirculars();
  const noticeDocuments = await getDocumentsByCategory("notices");
  const links: QuickLink[] = getRoutesInGroup("academics", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Academics" title={["Circulars &", "Notices"]} description="Official circulars issued by the institute, newest first." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "circulars",
            node: (
              <PageSection name="default">
                <SectionPageShell group="academics" label="Academics sections">
                  <div className="space-y-16">
                    <div>
                      <h3 className="mb-6 text-xl font-bold text-primary">Latest circulars</h3>
                      {circulars.length > 0 ? (
                        <ol className="divide-y divide-primary/10 border-y border-primary/10">
                          {circulars.map((circular) => (
                            <li key={circular.id} data-anim="row" className="flex flex-wrap items-center justify-between gap-3 py-4">
                              <p className="text-base font-medium text-primary">{circular.title}</p>
                              <p className="shrink-0 text-sm text-muted-foreground">{circular.dateLabel}</p>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <SectionNote title="No circulars published yet">Circulars will be listed here as they are issued.</SectionNote>
                      )}
                    </div>

                    <div>
                      <h3 className="mb-6 text-xl font-bold text-primary">Notice PDFs</h3>
                      {noticeDocuments.length > 0 ? (
                        <DocumentList documents={noticeDocuments} />
                      ) : (
                        <SectionNote title="Notice PDFs are being uploaded">Scanned copies of notices will appear here once uploaded.</SectionNote>
                      )}
                    </div>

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
