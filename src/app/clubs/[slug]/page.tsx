import type { Metadata } from "next";
import { Lens } from "@/components/ui/Lens";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Check, Sparkles, Trophy, Users } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage } from "@/components/home/SmartImage";
import { DepartmentMessageCard } from "@/components/pages/DepartmentMessageCard";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { clubs } from "@/lib/data/clubs/clubs";
import { getClubDetail } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { getSeoMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return clubs.filter((club) => club.slug).map((club) => ({ slug: club.slug as string }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const club = clubs.find((c) => c.slug === slug);
  return club ? getSeoMetadata(`/clubs/${slug}`, { title: club.name, description: club.summary }) : {};
}

function Heading({ icon: Icon, children }: { icon: typeof Users; children: React.ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-2.5 text-xl font-extrabold text-primary sm:text-2xl">
      <Icon aria-hidden className="size-5 text-eit-accent" />
      {children}
    </h2>
  );
}

/** One club: the head's message (overview), about, sub-societies, activities, achievements, upcoming plans, other clubs. */
export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const club = await getClubDetail(slug);
  if (!club) notFound();
  const path = `/clubs/${slug}`;

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Student Clubs"
        title={[club.name]}
        description={club.tagline ? `“${club.tagline}”` : club.summary}
        secondaryAction={{ label: "All clubs", href: "/clubs" }}
        tone="lilac"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "overview",
            node: (
              <PageSection name="default" eyebrow="Overview" title={["About the", "club"]}>
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                  <div className="space-y-10">
                    {club.head && (
                      <section aria-label="Message from the club head">
                        <DepartmentMessageCard name={club.head.name} designation={club.head.designation} message={club.head.message} photo={club.head.photo} variant="full" />
                      </section>
                    )}
                    {club.summary && <p data-anim="card" className="text-lg leading-relaxed text-primary/85">{club.summary}</p>}

                    {club.subSocieties && club.subSocieties.length > 0 && (
                      <section>
                        <Heading icon={Users}>Sub-societies</Heading>
                        <ul className="grid gap-3 sm:grid-cols-2">
                          {club.subSocieties.map((sub) => (
                            <li key={sub.name} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-5">
                              <p className="font-bold text-primary">{sub.name}</p>
                              <p className="mt-1 text-sm text-muted-foreground">{sub.tagline}</p>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}

                    {club.activities.length > 0 && (
                      <section>
                        <Heading icon={CalendarDays}>Activities and initiatives</Heading>
                        <ol className="space-y-5 border-l-2 border-eit-accent/40 pl-6">
                          {club.activities.map((act) => (
                            <li key={act.id} data-anim="row" className="relative">
                              <span aria-hidden className="absolute top-1.5 -left-[1.95rem] size-3 rounded-full border-2 border-eit-accent bg-card" />
                              <p className="font-bold text-primary">
                                {act.title}
                                {act.date && <span className="ml-2 text-sm font-medium text-muted-foreground">{formatDay(act.date)}</span>}
                              </p>
                              {act.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{act.description}</p>}
                            </li>
                          ))}
                        </ol>
                      </section>
                    )}
                  </div>

                  <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
                    {club.photo?.ready && (
                      <div data-anim="card" className="relative aspect-[4/3] overflow-hidden rounded-2xl [container-type:inline-size]">
                        <Lens className="absolute inset-0"><SmartImage image={club.photo} accent={club.accent} sizes="(min-width: 1024px) 34vw, 90vw" /></Lens>
                      </div>
                    )}
                    <div data-anim="card" className="light-ctx rounded-2xl p-6 text-primary" style={{ backgroundColor: club.accent }}>
                      <p className="text-xs font-bold tracking-[0.14em] uppercase opacity-70">At a glance</p>
                      <dl className="mt-4 grid grid-cols-2 gap-4">
                        <div>
                          <dt className="text-xs font-semibold opacity-70">Sub-societies</dt>
                          <dd className="text-3xl font-extrabold">{club.subSocieties?.length ?? 0}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold opacity-70">Activities</dt>
                          <dd className="text-3xl font-extrabold">{club.activities.length}</dd>
                        </div>
                      </dl>
                      {club.tagline && <p className="mt-4 text-sm font-semibold italic">“{club.tagline}”</p>}
                    </div>

                    {club.achievements && club.achievements.length > 0 && (
                      <section data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                        <h2 className="flex items-center gap-2 text-lg font-extrabold text-primary">
                          <Trophy aria-hidden className="size-5 text-eit-accent" />
                          Achievements
                        </h2>
                        <ul className="mt-4 space-y-3">
                          {club.achievements.map((a) => (
                            <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-primary/85">
                              <Check aria-hidden className="mt-0.5 size-4 shrink-0 rounded-full bg-eit-accent/25 p-0.5 text-primary" />
                              {a}
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}

                    {club.upcoming && (
                      <section data-anim="card" className="rounded-2xl border border-primary/10 bg-eit-surface p-6">
                        <h2 className="flex items-center gap-2 text-lg font-extrabold text-primary">
                          <Sparkles aria-hidden className="size-5 text-eit-accent" />
                          Coming up
                        </h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {club.upcoming
                            .replace(/\.$/, "")
                            .split(/,\s*/)
                            .map((item) => (
                              <li key={item} className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-primary">
                                {item}
                              </li>
                            ))}
                        </ul>
                      </section>
                    )}

                    <section data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                      <h2 className="text-lg font-extrabold text-primary">Want to join?</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Membership is open to students of every programme. Meet the club at its next activity or contact the Student Welfare office.</p>
                      <Link href="/contact" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                        Contact us
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </section>
                  </aside>
                </div>
                <PageContentBlocks path={path} className="mt-14" />
              </PageSection>
            ),
          },
          {
            slug: "other-clubs",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Explore" title={["Other", "clubs"]}>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {club.others.map((other) => (
                    <li key={other.slug} data-anim="card">
                      <Link href={`/clubs/${other.slug}`} className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-card p-5 transition-colors hover:border-primary/25">
                        <div className="min-w-0">
                          <p className="font-bold text-primary">{other.name}</p>
                          {other.tagline && <p className="mt-0.5 truncate text-sm text-muted-foreground">{other.tagline}</p>}
                        </div>
                        <ArrowRight aria-hidden className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
