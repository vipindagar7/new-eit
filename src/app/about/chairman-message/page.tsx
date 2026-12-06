import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { Lens } from "@/components/ui/Lens";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getLeadershipMessages } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about/chairman-message";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const chairman = (await getLeadershipMessages()).find((person) => person.designation.toLowerCase().includes("chairman"));

  return (
    <>
      <PageHero path={path} eyebrow="Leadership" title={["Chairman's", "Message"]} description="A word from the Chairman of Echelon Institute of Technology." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "message",
            node: (
              <PageSection name="default" eyebrow="Leadership" title={["Chairman's", "message"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  {chairman ? (
                    <div data-anim="card" className="flex flex-col gap-8 rounded-2xl border border-primary/10 bg-eit-surface p-8 sm:flex-row sm:items-start sm:p-10">
                      <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                        <Lens className="absolute inset-0" lensSize={64} zoomFactor={2.2}><SmartImage image={chairman.photo} accent="#CFE7EC" label={initials(chairman.name)} sizes="96px" /></Lens>
                      </div>
                      <div>
                        <p className="text-xl font-semibold text-primary">{chairman.name}</p>
                        <p className="text-sm font-medium text-muted-foreground">{chairman.designation}</p>
                        <div className="mt-4 space-y-4 text-base leading-relaxed text-primary/80">
                          {chairman.message.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <SectionNote title="The Chairman's message is being finalised">
                      This page will carry a message from the Chairman once it is supplied by the institute.
                    </SectionNote>
                  )}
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
