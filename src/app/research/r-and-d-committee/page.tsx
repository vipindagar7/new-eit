import { Check } from "lucide-react";
import { rdAbout } from "@/lib/data/research/committee";
import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getRdCommittee } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/research/r-and-d-committee";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const members = await getRdCommittee();
  const links: QuickLink[] = getRoutesInGroup("research", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Research & Innovation" title={["R&D", "Committee"]} description="The committee steering research and development activity across EIT." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
              <SectionPageShell group="research" label="Research sections">
                  {rdAbout.intro && <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{rdAbout.intro}</p>}
                  {rdAbout.goals && rdAbout.goals.length > 0 && (
                    <section data-anim="card" className="mt-8 rounded-2xl border border-primary/10 bg-card p-6 sm:p-7">
                      <h3 className="text-lg font-bold text-primary">What the committee works towards</h3>
                      <ul className="mt-4 grid gap-3 md:grid-cols-2">
                        {rdAbout.goals.map((goal) => (
                          <li key={goal} className="flex gap-3 text-[0.9375rem] leading-relaxed text-primary/85">
                            <Check aria-hidden className="mt-1 size-4 shrink-0 rounded-full bg-eit-accent/25 p-0.5 text-primary" />
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {members.length > 0 ? (
                    <div className="mt-12">
                      <h3 className="mb-4 text-lg font-bold text-primary">Committee members</h3>
                      <CommitteeTable members={members} />
                    </div>
                  ) : (
                    <SectionNote title="R&D Committee composition is being finalised">
                      The committee&apos;s charter and member list will appear here once supplied by the institute.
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
