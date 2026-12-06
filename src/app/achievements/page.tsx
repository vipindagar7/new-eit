import Image from "next/image";
import { Lens } from "@/components/ui/Lens";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { academicDistinctions as academicDistinctionsData } from "@/data/students/academic-distinctions";
import { achievements as achievementsData } from "@/data/students/achievements";
import { prashasti2026 as prashasti2026Data } from "@/data/students/prashasti-2026";
import { publicFileExists } from "@/lib/public-files";
import { getSeoMetadata } from "@/lib/seo";

const path = "/achievements";

export const generateMetadata = () => getSeoMetadata(path);

/** Academic distinctions, students' achievements (with photos) and the Prashasti 2K26 recognition list. */
export default function Page() {
  const d = academicDistinctionsData;
  const prashasti = prashasti2026Data;
  const awardCount = prashasti.categories.reduce((n, c) => n + c.awards.length, 0);

  return (
    <>
      <PageHero path={path} eyebrow="Students" title={["Students'", "Achievements"]} description="Celebrating excellence, talent, and success." tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "achievements",
            node: (
              <PageSection name="default" eyebrow="Students' achievements" title={["Celebrating", "excellence"]}>
                <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {achievementsData.map((a) => {
                    const img = "image" in a && a.image && publicFileExists(a.image.src) ? a.image : null;
                    return (
                      <li key={a.id} data-anim="card" className="flex flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card">
                        {img ? (
                          <div className="relative aspect-[4/3] bg-eit-surface">
                            <Lens className="absolute inset-0"><Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-cover" /></Lens>
                          </div>
                        ) : (
                          <div className="grid aspect-[4/3] place-items-center bg-eit-mist text-primary">
                            <Award aria-hidden className="size-12" />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-5">
                          {"category" in a && a.category && <span className="w-fit rounded-full bg-eit-surface px-2.5 py-1 text-xs font-bold text-primary">{a.category}</span>}
                          <h3 className="mt-3 text-lg leading-snug font-extrabold text-primary">{a.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
                          {a.students.length > 0 && (
                            <p className="mt-auto pt-4 text-sm text-primary/80">
                              {"team" in a && a.team ? <strong>{a.team}: </strong> : null}
                              {a.students.join(", ")}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "academic-distinctions",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Excellence that inspires" title={["Academic", "Distinctions"]} description={d.intro}>
                <h3 className="text-lg font-bold text-primary">{d.title}</h3>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-primary/10 bg-card">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <thead className="bg-primary text-primary-foreground">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">#</th>
                        {d.columns.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {d.students.map((s, i) => (
                        <tr key={s.rollNo} className="border-t border-primary/10 even:bg-eit-surface/50">
                          <td className="px-4 py-2.5 tabular-nums text-muted-foreground">{i + 1}</td>
                          <td className="px-4 py-2.5">{s.course}</td>
                          <td className="px-4 py-2.5 tabular-nums">{s.rollNo}</td>
                          <td className="px-4 py-2.5 font-semibold text-primary">{s.name}</td>
                          <td className="px-4 py-2.5 font-bold tabular-nums text-primary">{s.cgpa}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </PageSection>
            ),
          },
          {
            slug: "prashasti",
            node: (
              <PageSection name="default" eyebrow={prashasti.subtitle} title={[prashasti.title]}>
                <div className="grid gap-6 rounded-[1.75rem] bg-primary p-6 text-primary-foreground sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center">
                  <div>
                    <p className="text-[clamp(3rem,6vw,4.5rem)] leading-none font-extrabold tracking-tight tabular-nums">{awardCount}</p>
                    <p className="mt-1 text-sm font-semibold text-primary-foreground/80">awards in {prashasti.categories.length} categories</p>
                  </div>
                  <div>
                    <ul className="flex flex-wrap gap-2 text-sm">
                      {prashasti.categories.map((c) => (
                        <li key={c.id} className="rounded-full bg-white/10 px-3 py-1">
                          {c.title} <span className="font-bold tabular-nums">{c.awards.length}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/achievements/prashasti-2026" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:bg-white/90">
                      See every award
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </div>
                </div>
              </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
