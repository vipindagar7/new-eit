import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getFacultyDevelopmentPrograms } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/fdp";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const programs = await getFacultyDevelopmentPrograms();
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["FDPs and", "Funding Agencies"]} description="Training programmes for faculty, and the national academies EIT faculty attend for development programmes." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
              <SectionPageShell group="research" label="Research sections">
                  {programs.length > 0 ? (
                    <ul className="divide-y divide-primary/10 border-y border-primary/10">
                      {programs.map((program) => (
                        <li key={program.id} data-anim="row" className="py-5">
                          {program.url ? (
                            <a href={program.url} target="_blank" rel="noopener noreferrer" className="text-base font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                              {program.title} ↗
                            </a>
                          ) : (
                            <p className="text-base font-semibold text-primary">{program.title}</p>
                          )}
                          <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                            {[program.organiser, program.date].filter(Boolean).join(" · ")}
                          </p>
                          <RichHtml html={program.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                        {"fileUrl" in program && program.fileUrl && <PdfViewer file={program.fileUrl as string} title={program.title} label="View certificate" className="mt-3" />}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="FDP records are being compiled">
                      Faculty Development Programs conducted and attended by EIT faculty will appear here once compiled.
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
