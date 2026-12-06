import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { Lens } from "@/components/ui/Lens";
import { boardRank } from "@/lib/data/about/governance";
import { SITE_URL } from "@/lib/constants";
import { getBoardOfGovernors } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about/board-of-governors";
const INSTITUTE = "Echelon Institute of Technology, Faridabad";

/** Board members sorted for display: Chairman, Member Secretary, then everyone else in file order. */
async function getBoard() {
  const members = await getBoardOfGovernors();
  return members.map((m, i) => ({ m, i })).sort((a, b) => boardRank(a.m.role) - boardRank(b.m.role) || a.i - b.i).map(({ m }) => m);
}

export async function generateMetadata(): Promise<Metadata> {
  const board = await getBoard();
  const chair = board.find((m) => boardRank(m.role) === 0);
  const secretary = board.find((m) => boardRank(m.role) === 2);
  const others = board.filter((m) => boardRank(m.role) === 3).length;
  const lead = [chair && `Chairman ${chair.name}`, secretary && `Member Secretary ${secretary.name}`].filter(Boolean).join(", ");
  const title = "Board of Governors";
  const description = `Board of Governors of ${INSTITUTE} (EIT, affiliated to GGSIPU)${lead ? `: ${lead}` : ""}${others ? ` and ${others} members from academia, industry and the university.` : "."}`;
  return getSeoMetadata(path, {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Echelon Institute of Technology`, description, url: path, type: "website" },
    twitter: { card: "summary", title: `${title} | Echelon Institute of Technology`, description },
  });
}

export default async function Page() {
  const board = await getBoard();
  const leaders = board.filter((m) => boardRank(m.role) < 3);
  const members = board.filter((m) => boardRank(m.role) === 3);
  const messageFor = (role: string) =>
    boardRank(role) === 0 ? { href: "/about/chairman-message", label: "Read the Chairman's message" } : boardRank(role) === 2 ? { href: "/about/director-message", label: "Read the Director's message" } : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    "@id": `${SITE_URL}/#organization`,
    name: "Echelon Institute of Technology",
    alternateName: "EIT Faridabad",
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressLocality: "Faridabad", addressRegion: "Haryana", addressCountry: "IN" },
    member: board.map((m) => ({
      "@type": "OrganizationRole",
      roleName: `${m.role}, Board of Governors`,
      member: {
        "@type": "Person",
        name: m.name,
        ...(m.organisation ? { jobTitle: m.organisation } : {}),
        ...(m.photo?.ready ? { image: `${SITE_URL}${m.photo.src}` } : {}),
      },
    })),
  };

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Governance"
        title={["Board of", "Governors"]}
        description={`The Board of Governors of ${INSTITUTE}: the Chairman, the Member Secretary and members drawn from academia, industry and the affiliating university.`}
        tone="lilac"
      />
      {board.length > 0 && <JsonLd data={schema} />}

      <PageSections
        path={path}
        sections={[
          {
            slug: "members",
            node: (
              <PageSection name="default">
                <SectionPageShell group="about" label="About EIT sections">
                  {board.length === 0 ? (
                    <SectionNote title="The Board of Governors list is being finalised">
                      Names and roles of the members will appear here once supplied by the institute.
                    </SectionNote>
                  ) : (
                    <>
                      <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">Chairman and Member Secretary</h2>
                      <div className="mt-6 grid gap-6 lg:grid-cols-2">
                        {leaders.map((m) => {
                          const msg = messageFor(m.role);
                          return (
                            <article key={m.id} data-anim="card" className="grid grid-cols-[7.5rem_1fr] items-center gap-5 rounded-[1.75rem] border border-primary/10 bg-card p-5 sm:grid-cols-[9.5rem_1fr] sm:p-6">
                              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-eit-lilac/40 [container-type:inline-size]">
                                <Lens className="absolute inset-0" lensSize={90} zoomFactor={2}>
                                  <SmartImage image={m.photo} accent="#C8A5C9" label={initials(m.name)} sizes="160px" />
                                </Lens>
                              </div>
                              <div className="min-w-0">
                                <p className="w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold tracking-wide text-primary-foreground uppercase">{m.role}</p>
                                <h3 className="mt-3 text-xl leading-snug font-extrabold text-primary sm:text-2xl">{m.name}</h3>
                                {m.organisation && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.organisation}</p>}
                                {msg && (
                                  <Link href={msg.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                                    {msg.label}
                                    <ArrowUpRight aria-hidden className="size-4" />
                                  </Link>
                                )}
                              </div>
                            </article>
                          );
                        })}
                      </div>

                      {members.length > 0 && (
                        <>
                          <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">Members of the Board</h2>
                          <p className="mt-2 text-sm text-muted-foreground">{members.length} members, listed with their role on the Board and their position.</p>
                          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                            {members.map((m) => (
                              <li key={m.id} data-anim="card">
                                <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card">
                                  <div className="relative aspect-[4/3] bg-eit-lilac/30 [container-type:inline-size]">
                                    <Lens className="absolute inset-0" lensSize={110} zoomFactor={2}>
                                      <SmartImage image={m.photo} accent="#D9C6E6" label={initials(m.name)} sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 50vw" />
                                    </Lens>
                                  </div>
                                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                                    <p className="text-[0.7rem] font-bold tracking-wide text-primary/70 uppercase sm:text-xs">{m.role}</p>
                                    <h3 className="mt-1.5 text-base leading-snug font-extrabold text-primary sm:text-lg">{m.name}</h3>
                                    {m.organisation && <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">{m.organisation}</p>}
                                  </div>
                                </article>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      <nav aria-label="Related pages" className="mt-14 rounded-2xl bg-eit-surface p-5 sm:p-6">
                        <h2 className="text-lg font-bold text-primary">Related</h2>
                        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                          {[
                            { href: "/about/chairman-message", label: "Chairman's message" },
                            { href: "/about/director-message", label: "Director's message" },
                            { href: "/about/iqac", label: "IQAC" },
                            { href: "/about/mandatory-disclosure", label: "Mandatory disclosure" },
                            { href: "/about", label: "About EIT" },
                          ].map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="inline-flex rounded-full border border-primary/15 bg-card px-4 py-2 font-semibold text-primary hover:bg-primary hover:text-primary-foreground">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </>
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
