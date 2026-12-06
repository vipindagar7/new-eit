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

const path = "/about/director-message";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const director = (await getLeadershipMessages()).find((person) => person.designation.toLowerCase().includes("director"));

  return (
    <>
      <PageHero path={path} eyebrow="Leadership" title={["Director's", "Message"]} description="A word from the Director of Echelon Institute of Technology." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "message",
            node: (
              <PageSection name="default" eyebrow="Leadership" title={["Director's", "message"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  {director ? (
                    <div data-anim="card" className="flex flex-col gap-8 rounded-2xl border border-primary/10 bg-eit-surface p-8 sm:flex-row sm:items-start sm:p-10">
                      <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                        <Lens className="absolute inset-0" lensSize={64} zoomFactor={2.2}><SmartImage image={director.photo} accent="#D3E9DC" label={initials(director.name)} sizes="96px" /></Lens>
                      </div>
                      <div>
                        <p className="text-xl font-semibold text-primary">{director.name}</p>
                        <p className="text-sm font-medium text-muted-foreground">{director.designation}</p>
                        <div className="mt-4 space-y-4 text-base leading-relaxed text-primary/80">
                          {director.message.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <SectionNote title="The Director's message is being finalised">
                      This page will carry a message from the Director once it is supplied by the institute.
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
