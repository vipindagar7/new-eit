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
import { getConferencePapers } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/conference-papers";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page(props: PageProps<"/research/conference-papers">) {
  const { year } = await props.searchParams;
  const papers = await getConferencePapers();
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["Conference", "Papers"]} description="Papers presented by EIT faculty and students at national and international conferences." tone="peach" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
              <SectionPageShell group="research" label="Research sections">
                  {papers.length > 0 ? (
                    <PublicationList papers={papers} path={path} year={typeof year === "string" ? year : undefined} />
                  ) : (
                    <SectionNote title="Conference papers are being compiled">
                      Papers presented at conferences by EIT faculty and students will appear here once compiled.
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
