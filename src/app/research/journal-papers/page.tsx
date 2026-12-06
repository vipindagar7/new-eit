import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { PublicationList } from "@/components/pages/PublicationList";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { journalPaperDepartments } from "@/lib/data/departments/departments";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getJournalPapers } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/journal-papers";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page(props: PageProps<"/research/journal-papers">) {
  const { year } = await props.searchParams;
  const all = await getJournalPapers();
  const general = all;
  const departmentLinks: QuickLink[] = journalPaperDepartments.map((department) => ({
    href: `/research/journal-papers/${department.slug}`,
    label: `${department.shortName} journal papers`,
    description: `${all.filter((paper) => paper.departmentSlug === department.slug).length || "No"} papers listed`,
  }));
  const links = getRoutesInGroup("research", [path]).filter((route) => !route.path.startsWith("/research/journal-papers/"));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["Journal", "Papers"]} description="Papers published by EIT faculty and students in peer-reviewed journals." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default" eyebrow="By department" title={["Browse by", "department"]}>
                <SectionPageShell group="research" label="Research sections">
                  <QuickLinksGrid links={departmentLinks} columns={2} />

                  <div className="mt-16">
                    <h3 className="mb-6 text-xl font-bold text-primary">All journal papers</h3>
                    {general.length > 0 ? (
                      <PublicationList papers={general} path={path} year={typeof year === "string" ? year : undefined} />
                    ) : (
                      <SectionNote title="Journal papers are being compiled">
                        Papers not tied to a single department will appear here once compiled.
                      </SectionNote>
                    )}
                  </div>

                  <PageContentBlocks path={path} className="mt-14" />
                </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "research"]}>
                <QuickLinksGrid links={links.map((route) => ({ href: route.path, label: route.title }))} columns={3} />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
