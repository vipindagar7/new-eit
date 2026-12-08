import { notFound } from "next/navigation";
import { isEmptyPage } from "@/lib/empty-pages";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRecruitersSpeak } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/recruiters-speak";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  if (await isEmptyPage(path)) notFound();
  const voices = await getRecruitersSpeak();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Recruiters", "Speak"]} description="What recruiting partners say about EIT graduates." tone="peach" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {voices.length > 0 ? (
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {voices.map((voice) => (
                        <li key={voice.id} data-anim="card" className="flex flex-col gap-4 rounded-2xl border border-primary/10 bg-eit-surface p-6">
                          <blockquote className="text-base leading-relaxed text-primary/85">&ldquo;{voice.quote}&rdquo;</blockquote>
                          <div className="mt-auto flex items-center gap-3">
                            <div className="relative aspect-square w-11 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                              <SmartImage image={voice.photo} accent="#F3C4AA" label={initials(voice.name)} sizes="44px" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-primary">{voice.name}</p>
                              <p className="text-xs text-muted-foreground">{[voice.designation, voice.organisation].filter(Boolean).join(", ")}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Recruiter quotes are being collected">
                      Quotes from recruiting partners will appear here once collected by the placement cell.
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
