import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DepartmentMessageCard } from "@/components/pages/DepartmentMessageCard";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid } from "@/components/pages/QuickLinksGrid";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { trainingPathways } from "@/lib/data/training/training";
import { getCentres, getPddDivision } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/centres/pdd";

export const generateMetadata = () => getSeoMetadata(path);

/** PDD overview: what the division does, the Head's message (first paragraph), and where to go next. */
export default async function Page() {
  const [pdd, centres] = await Promise.all([getPddDivision(), getCentres()]);

  return (
    <>
      <PageHero path={path} eyebrow="Centres" title={["Professional Development", "Division"]} description="Semester-wise training, Centres of Excellence, workshops and career readiness — the PDD at EIT." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="pdd" label="PDD sections">
                  <div className="space-y-16">
                    <p data-anim="card" className="max-w-3xl text-lg leading-relaxed text-primary/85">{pdd.intro}</p>

                    <section aria-labelledby="pdd-head">
                      <h2 id="pdd-head" className="mb-5 text-xl font-extrabold text-primary sm:text-2xl">Message from the Head, PDD</h2>
                      <DepartmentMessageCard name={pdd.head.name} designation={pdd.head.designation} message={pdd.head.message} photo={pdd.head.photo} href="/centres/pdd/message" />
                    </section>

                    <section aria-labelledby="pdd-focus">
                      <h2 id="pdd-focus" className="mb-5 text-xl font-extrabold text-primary sm:text-2xl">What the division does</h2>
                      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {pdd.focus.map((item, index) => (
                          <li key={item.title} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                            <span className="text-sm font-bold tabular-nums text-eit-accent">{String(index + 1).padStart(2, "0")}</span>
                            <p className="mt-2 text-base font-bold text-primary">{item.title}</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {centres.length > 0 && (
                      <section aria-labelledby="pdd-centres">
                        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                          <h2 id="pdd-centres" className="text-xl font-extrabold text-primary sm:text-2xl">Centres of Excellence</h2>
                          <Link href="/centres" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                            All centres
                            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                        <ul className="flex flex-wrap gap-2.5">
                          {centres.map((centre) => (
                            <li key={centre.id} data-anim="card">
                              <Link href={centre.href || "/centres"} className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white" style={{ borderColor: centre.accent }}>
                                {centre.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}

                    {trainingPathways && trainingPathways.rows.length > 0 && (
                      <section aria-labelledby="pdd-pathways">
                        <h2 id="pdd-pathways" className="mb-5 text-xl font-extrabold text-primary sm:text-2xl">{trainingPathways.title}</h2>
                        <div data-anim="card" className="overflow-x-auto rounded-xl border border-primary/15 bg-card">
                          <table className="w-full min-w-[34rem] text-left text-sm">
                            <thead className="bg-eit-surface text-primary">
                              <tr>
                                <th scope="col" className="px-4 py-3 font-semibold">Programme</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Semester</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Training modules</th>
                              </tr>
                            </thead>
                            <tbody>
                              {trainingPathways.rows.map((row) => (
                                <tr key={`${row.programme}-${row.semester}`} className="border-t border-primary/10 align-top">
                                  <th scope="row" className="px-4 py-3 font-semibold text-primary">{row.programme}</th>
                                  <td className="px-4 py-3 whitespace-nowrap text-primary/80">{row.semester}</td>
                                  <td className="px-4 py-3">
                                    <ul className="flex flex-wrap gap-1.5">
                                      {row.modules.map((m) => (
                                        <li key={m} className="rounded-full bg-primary/5 px-2.5 py-1 text-xs font-semibold text-primary">{m}</li>
                                      ))}
                                    </ul>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    )}

                    <QuickLinksGrid
                      columns={3}
                      links={[
                        { href: "/training", label: "Trainings, workshops and seminars", description: "Everything conducted so far." },
                        { href: "/centres", label: "Centres of Excellence", description: "Industry-partnered labs and their certifications." },
                        { href: "/placements", label: "Career Development and Outreach", description: "Placements, recruiters and career support (CDOD)." },
                      ]}
                    />
                  </div>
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
