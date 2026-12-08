import Link from "next/link";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { programs } from "@/lib/data/programs/programs";
import { computePlacementStats, getCmsOnlyPrograms, getPlacedStudents } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const path = "/placements/placed-students";

export const generateMetadata = () => getSeoMetadata(path);

const pill = (active: boolean) =>
  cn("rounded-full border px-3.5 py-1 text-sm font-semibold transition-colors", active ? "border-primary bg-primary text-white" : "border-primary/20 text-primary hover:bg-eit-mist");

export default async function Page(props: PageProps<"/placements/placed-students">) {
  const sp = await props.searchParams;
  const all = await getPlacedStudents();
  const batches = [...new Set(all.map((s) => s.batch))].sort((a, b) => b.localeCompare(a));
  const batch = typeof sp.batch === "string" && batches.includes(sp.batch) ? sp.batch : batches[0];
  const inBatch = all.filter((s) => s.batch === batch);
  const programList = [...programs, ...(await getCmsOnlyPrograms())];
  const programSlugs = [...new Set(inBatch.map((s) => s.programSlug).filter((s): s is string => Boolean(s)))];
  const program = typeof sp.program === "string" && programSlugs.includes(sp.program) ? sp.program : undefined;
  const shown = program ? inBatch.filter((s) => s.programSlug === program) : inBatch;
  const stats = computePlacementStats(inBatch);
  const programName = (slug: string) => programList.find((p) => p.slug === slug)?.name ?? slug;
  const href = (b?: string, p?: string) => {
    const q = new URLSearchParams();
    if (b) q.set("batch", b);
    if (p) q.set("program", p);
    const s = q.toString();
    return s ? `${path}?${s}` : path;
  };

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Placed", "Students"]} description="Students placed through campus drives, batch by batch." tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "students",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {all.length === 0 ? (
                    <SectionNote title="Placed students are being compiled">The students placed in each batch will appear here once their details are confirmed.</SectionNote>
                  ) : (
                    <div className="space-y-10">
                      <nav aria-label="Filter by batch" className="flex flex-wrap items-center gap-2">
                        <span className="mr-1 text-xs font-bold tracking-[0.12em] text-eit-slate uppercase">Batch</span>
                        {batches.map((b) => (
                          <Link key={b} href={href(b)} scroll={false} aria-current={b === batch ? "true" : undefined} className={pill(b === batch)}>
                            {b}
                          </Link>
                        ))}
                      </nav>

                      {programSlugs.length > 1 && (
                        <nav aria-label="Filter by program" className="flex flex-wrap items-center gap-2">
                          <span className="mr-1 text-xs font-bold tracking-[0.12em] text-eit-slate uppercase">Program</span>
                          <Link href={href(batch)} scroll={false} aria-current={!program ? "true" : undefined} className={pill(!program)}>
                            All
                          </Link>
                          {programSlugs.map((slug) => (
                            <Link key={slug} href={href(batch, slug)} scroll={false} aria-current={slug === program ? "true" : undefined} className={pill(slug === program)}>
                              {programName(slug)}
                            </Link>
                          ))}
                        </nav>
                      )}

                      {stats.length > 0 && !program && (
                        <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-primary/10 bg-eit-surface p-6 lg:grid-cols-4">
                          {stats.map((s) => (
                            <div key={s.id} className="flex flex-col-reverse">
                              <dt className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</dt>
                              <dd className="text-3xl font-extrabold tracking-[-0.03em] text-primary">{s.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {shown.map((s) => (
                          <li key={s.id} data-anim="card" className="flex gap-4 rounded-2xl border border-primary/10 bg-card p-5">
                            <div className="relative size-16 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                              <SmartImage image={s.photo ? { src: s.photo.src, alt: s.photo.alt, ready: s.photo.ready ?? true } : undefined} accent="#CFE7EC" label={initials(s.name)} sizes="64px" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-base font-semibold text-primary">{s.name}</p>
                              <p className="text-sm font-medium text-primary/80">{s.company}</p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {[s.role, s.programSlug ? programName(s.programSlug) : "", s.location].filter(Boolean).join(" · ")}
                              </p>
                              {typeof s.packageLpa === "number" && <p className="mt-1.5 text-sm font-bold text-primary">{s.packageLpa} LPA</p>}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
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
