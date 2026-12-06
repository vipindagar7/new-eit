import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { PublicationList } from "@/components/pages/PublicationList";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getDepartment, journalPaperDepartments } from "@/lib/data/departments/departments";
import { hasRoute } from "@/lib/data/site/routes";
import { getJournalPapers } from "@/lib/content";
import { getRouteMetadata } from "@/lib/metadata";
import { getSeoMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return journalPaperDepartments.map((department) => ({ department: department.slug }));
}

export async function generateMetadata(props: PageProps<"/research/journal-papers/[department]">): Promise<Metadata> {
  const { department } = await props.params;
  return getSeoMetadata(`/research/journal-papers/${department}`);
}

export default async function Page(props: PageProps<"/research/journal-papers/[department]">) {
  const { department: slug } = await props.params;
  const { year } = await props.searchParams;
  const path = `/research/journal-papers/${slug}`;
  if (!hasRoute(path)) notFound();

  const department = getDepartment(slug);
  if (!department) notFound();

  const papers = await getJournalPapers(department.slug);
  const links: QuickLink[] = journalPaperDepartments
    .filter((d) => d.slug !== department.slug)
    .map((d) => ({ href: `/research/journal-papers/${d.slug}`, label: `${d.shortName} journal papers` }));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Research & Innovation"
        title={[department.shortName, "Journal Papers"]}
        description={`Papers published by ${department.name} faculty and students in peer-reviewed journals.`}
        tone="sage"
      />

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
                    <SectionNote title={`${department.shortName} journal papers are being compiled`}>
                      Papers published by this department&apos;s faculty and students will appear here once compiled.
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
              <PageSection name="default" bg="surface" eyebrow="More" title={["Other", "departments"]}>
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
