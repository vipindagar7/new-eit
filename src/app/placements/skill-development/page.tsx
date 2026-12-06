import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { Lens } from "@/components/ui/Lens";
import { SmartImage } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getPlacementActivities } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/skill-development";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const programs = await getPlacementActivities("skill-development");

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Skill", "Development"]} description="Training programs that prepare students for placement drives and the workplace." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {programs.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2">
                      {programs.map((program) => (
                        <li key={program.id} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                          {program.images?.[0] && (
                            <div className="relative aspect-[16/9] overflow-hidden [container-type:inline-size]">
                              <Lens className="absolute inset-0"><SmartImage image={program.images[0]} accent="#CFE7EC" sizes="(min-width: 1024px) 45vw, 90vw" /></Lens>
                            </div>
                          )}
                          <div className="p-6">
                            <p className="text-base font-semibold text-primary">{program.title}</p>
                            {program.date && <p className="mt-1 text-xs text-muted-foreground">{program.date}</p>}
                            <RichHtml html={program.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Skill development programs are being compiled">
                      Details of skill-development and training programs will appear here once compiled.
                    </SectionNote>
                  )}
                  <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
