import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { trainingPathways } from "@/lib/data/training/training";
import { getAllEvents } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";
import { getConductedTrainings, type ConductedType } from "@/lib/training";
import { cn } from "@/lib/utils";

const path = "/training";

export const generateMetadata = () =>
  getSeoMetadata(path, { title: "Trainings, Workshops and Seminars", description: "Trainings, workshops, seminars and faculty development programmes conducted at Echelon Institute of Technology." });

const TYPES: { id: ConductedType; label: string }[] = [
  { id: "Training", label: "Trainings" },
  { id: "Workshop", label: "Workshops" },
  { id: "Seminar", label: "Seminars and sessions" },
  { id: "FDP", label: "FDPs" },
];

/** Solid pastels so navy text stays readable in both themes. */
const typeStyle: Record<ConductedType, string> = {
  Training: "bg-eit-sage",
  Workshop: "bg-eit-butter",
  Seminar: "bg-eit-mist",
  FDP: "bg-eit-lilac",
};

const fmt = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** Only what has already been conducted — trainings, workshops, seminars and FDPs. Certifications live on each lab's page. */
export default async function Page(props: PageProps<"/training">) {
  const { type } = await props.searchParams;
  const all = getConductedTrainings(await getAllEvents());
  const active = TYPES.find((t) => t.id.toLowerCase() === String(type ?? "").toLowerCase())?.id;
  const shown = active ? all.filter((item) => item.type === active) : all;
  const count = (t: ConductedType) => all.filter((item) => item.type === t).length;

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Professional Development Division"
        title={["Trainings, Workshops", "and Seminars"]}
        description="Everything conducted at EIT so far — semester trainings, hands-on workshops, expert seminars and faculty development programmes."
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "conducted",
            node: (
              <PageSection name="default" eyebrow="Conducted" title={["What we have", "run so far"]}>
                <nav aria-label="Filter by type" className="-mt-2 mb-10 flex flex-wrap gap-2">
                  {[{ id: undefined, label: "All", n: all.length }, ...TYPES.map((t) => ({ id: t.id, label: t.label, n: count(t.id) }))]
                    .filter((t) => t.n > 0)
                    .map((t) => {
                      const on = t.id === active;
                      return (
                        <Link
                          key={t.label}
                          href={t.id ? `${path}?type=${t.id.toLowerCase()}` : path}
                          scroll={false}
                          aria-current={on ? "true" : undefined}
                          className={cn("inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors", on ? "border-primary bg-primary text-white" : "border-primary/15 bg-card text-primary hover:bg-eit-surface")}
                        >
                          {t.label}
                          <span className="text-xs font-medium opacity-70">{t.n}</span>
                        </Link>
                      );
                    })}
                </nav>

                {shown.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {shown.map((item) => (
                      <li key={item.id} data-anim="card" className="group relative flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-card transition-shadow hover:shadow-[0_24px_44px_-28px_rgba(23,50,77,0.55)]">
                        {item.image && (
                          <div className="relative aspect-[16/9] overflow-hidden bg-eit-surface">
                            <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold text-primary", typeStyle[item.type])}>{item.type === "FDP" ? "FDP" : item.type}</span>
                            {item.date && (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                                <CalendarDays aria-hidden className="size-3.5" />
                                {fmt(item.date)}
                                {item.endDate && item.endDate !== item.date ? ` – ${fmt(item.endDate)}` : ""}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-3 text-lg leading-snug font-extrabold tracking-tight text-primary">
                            <Link href={item.href} className="after:absolute after:inset-0">
                              {item.title}
                            </Link>
                          </h3>
                          {item.summary && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>}
                          <div className="mt-auto space-y-1 pt-4 text-sm">
                            {item.provider && <p className="truncate font-semibold text-primary/75">{item.provider}</p>}
                            {item.audience && (
                              <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                                <Users aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                                {item.audience}
                              </p>
                            )}
                          </div>
                          <ArrowRight aria-hidden className="absolute right-5 bottom-5 size-4 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <SectionNote title="Nothing listed yet">Conducted trainings, workshops and seminars will appear here.</SectionNote>
                )}

                <p className="mt-10 text-sm text-muted-foreground">
                  Looking for certification tracks? Each lab lists its certifications on its own page under{" "}
                  <Link href="/centres" className="font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                    Centres of Excellence
                  </Link>
                  .
                </p>
              </PageSection>
            ),
          },
          ...(trainingPathways && trainingPathways.rows.length > 0
            ? [
                {
                  slug: "pathways",
                  node: (
                    <PageSection name="default" bg="surface" eyebrow="Semester-wise" title={[trainingPathways.title]}>
                      <div data-anim="card" className="overflow-x-auto rounded-2xl border border-primary/10 bg-card">
                        <table className="w-full min-w-[36rem] text-left text-sm">
                          <thead className="light-ctx bg-eit-mist text-primary">
                            <tr>
                              <th scope="col" className="px-5 py-3.5 font-bold">Programme</th>
                              <th scope="col" className="px-5 py-3.5 font-bold">Semester</th>
                              <th scope="col" className="px-5 py-3.5 font-bold">Training modules</th>
                            </tr>
                          </thead>
                          <tbody>
                            {trainingPathways.rows.map((row) => (
                              <tr key={`${row.programme}-${row.semester}`} className="border-t border-primary/10 align-top">
                                <th scope="row" className="px-5 py-3.5 font-semibold text-primary">{row.programme}</th>
                                <td className="px-5 py-3.5 whitespace-nowrap text-primary/80">{row.semester}</td>
                                <td className="px-5 py-3.5">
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
                    </PageSection>
                  ),
                },
              ]
            : []),
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
