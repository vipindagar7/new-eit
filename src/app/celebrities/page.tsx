import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { CelebrityGrid } from "@/components/pages/CelebrityGrid";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionNote } from "@/components/pages/SectionNote";
import { celebritiesSection } from "@/lib/data/home/celebrities";
import { celebritiesIntro, filmingAtEchelon } from "@/lib/data/celebrities/celebrities";
import { Clapperboard } from "lucide-react";
import { getCelebrities } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/celebrities";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const people = await getCelebrities();

  return (
    <>
      <PageHero
        path={path}
        eyebrow={celebritiesSection.eyebrow}
        title={celebritiesSection.title}
        description={celebritiesIntro ?? celebritiesSection.description}
        secondaryAction={{ label: "Alumni Network", href: "/alumni" }}
        tone="rose"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                {people.length > 0 ? (
                  <CelebrityGrid people={people} />
                ) : (
                  <SectionNote title="Celebrity Corner is being built">
                    Alumni, chief guests and speakers who have been part of the EIT story will appear here once added.
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "filming",
            node: filmingAtEchelon && (
              <PageSection name="default" bg="surface" eyebrow="On location" title={[filmingAtEchelon.title]} description={filmingAtEchelon.intro}>
                <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                  <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                    {filmingAtEchelon.productions.map((item) => (
                      <li key={item} data-anim="card" className="flex items-start gap-3 rounded-2xl border border-primary/10 bg-card p-5">
                        <Clapperboard aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                        <span className="text-base font-semibold text-primary">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div data-anim="card" className="light-ctx rounded-2xl bg-eit-mist p-6 text-primary">
                    <p className="text-sm font-bold tracking-wide uppercase opacity-70">Production houses</p>
                    <p className="mt-1 text-lg font-semibold">{filmingAtEchelon.houses}</p>
                    <p className="mt-5 text-sm font-bold tracking-wide uppercase opacity-70">Advertisement shoots</p>
                    <p className="mt-1 text-lg font-semibold">{filmingAtEchelon.ads}</p>
                  </div>
                </div>
              </PageSection>
            ),
          },
          {
            slug: "extra-content",
            node: (
              <PageContentSection path={path} />
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
