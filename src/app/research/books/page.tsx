import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { PublicationList } from "@/components/pages/PublicationList";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getBooksAndChapters } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/books";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page(props: PageProps<"/research/books">) {
  const { year } = await props.searchParams;
  const books = await getBooksAndChapters();
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["Books and", "Book Chapters"]} description="Books and book chapters authored by EIT faculty." tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
              <SectionPageShell group="research" label="Research sections">
                  {books.length > 0 ? (
                    <PublicationList papers={books} path={path} year={typeof year === "string" ? year : undefined} meta={(paper) => [paper.kind === "book" ? "Book" : "Book chapter", paper.venue, paper.yearLabel ?? paper.year, paper.isbn && `ISBN ${paper.isbn}`].filter(Boolean).join(" · ")} />
                  ) : (
                    <SectionNote title="Books and book chapters are being compiled">
                      Publications authored by EIT faculty will appear here once compiled.
                    </SectionNote>
                  )}
              <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "research"]}>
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
