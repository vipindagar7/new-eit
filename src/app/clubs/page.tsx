import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { clubsSection } from "@/lib/data/home/clubs";
import { getClubs, getProfessionalSocieties } from "@/lib/content";
import { clubsIntro } from "@/lib/data/clubs/clubs";
import { getSeoMetadata } from "@/lib/seo";

const path = "/clubs";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const clubs = await getClubs();
  const societies = await getProfessionalSocieties();

  return (
    <>
      <PageHero
        path={path}
        eyebrow={clubsSection.eyebrow}
        title={clubsSection.title}
        description={clubsIntro?.lead ?? clubsSection.description}
        secondaryAction={{ label: "Professional societies", href: "/clubs/professional-societies" }}
        tone="lilac"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "clubs",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                {clubs.length > 0 ? (
                  <>
                  {clubsIntro?.body && <p className="mb-10 max-w-3xl text-base leading-relaxed text-muted-foreground">{clubsIntro.body}</p>}
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {clubs.map((club) => (
                      <li key={club.id} data-anim="card" className="group relative flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-card transition-shadow hover:shadow-[0_24px_44px_-28px_rgba(23,50,77,0.55)]">
                        {club.photo?.ready ? (
                          <div className="relative aspect-[16/9] w-full overflow-hidden [container-type:inline-size]">
                            <SmartImage image={club.photo} accent={club.accent} sizes="(min-width: 1024px) 30vw, 90vw" />
                          </div>
                        ) : (
                          <span aria-hidden className="h-2 w-full" style={{ backgroundColor: club.accent }} />
                        )}
                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex items-center gap-4">
                            <div className="relative size-14 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                              <SmartImage image={club.logo} accent={club.accent} label={initials(club.name.replace(/\(.*?\)/g, ""))} sizes="56px" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-lg leading-tight font-extrabold text-primary">
                                <Link href={club.href ?? "/clubs"} className="after:absolute after:inset-0">
                                  {club.name}
                                </Link>
                              </h3>
                              {club.tagline && <p className="mt-0.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{club.tagline}</p>}
                            </div>
                          </div>
                          {club.summary && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{club.summary}</p>}
                          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary">
                            View club
                            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {clubsIntro?.tagline && <p className="mt-12 text-center text-lg font-semibold text-primary italic">“{clubsIntro.tagline}”</p>}
                  </>
                ) : (
                  <SectionNote title="Clubs are being added">Student clubs and their activities will appear here once supplied.</SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "professional-societies",
            node: societies.length > 0 && (
              <PageSection name="default" bg="surface" eyebrow="Professional societies" title={["Chapters and", "associations"]}>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {societies.map((society) => (
                    <li key={society.id} data-anim="card" className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card p-6">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                        <SmartImage image={society.logo} accent={society.accent} label={initials(society.name)} sizes="48px" />
                      </div>
                      <div>
                        <p className="text-base font-semibold text-primary">{society.name}</p>
                        {society.summary && <p className="mt-1 text-sm text-muted-foreground">{society.summary}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href="/clubs/professional-societies" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  All professional societies
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
