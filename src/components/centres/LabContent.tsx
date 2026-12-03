import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Quote } from "lucide-react";
import { SmartImage } from "@/components/home/SmartImage";
import { PageSection } from "@/components/pages/PageSection";
import { InlineBold } from "@/components/ui/InlineBold";
import { TrainingCard } from "@/components/training/TrainingCard";
import type { LabBlock, LabSection } from "@/types/data/centres/centres";
import type { Training } from "@/types/data/training/training";
import type { CentreView } from "@/types/sections";
import { cn } from "@/lib/utils";
import { LabNav } from "./LabNav";

/** Pastel fills for the cards of a lab page. Each is a solid pastel, so navy text stays readable in dark mode too. */
const PASTELS = ["bg-eit-mist", "bg-eit-sage", "bg-eit-peach", "bg-eit-blush", "bg-eit-butter", "bg-eit-lilac"] as const;

/** A list of short points as a grid of numbered tiles. */
function TileList({ items, columns = 2 }: { items: string[]; columns?: 2 | 3 }) {
  return (
    <ul className={cn("grid gap-3", columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2")}>
      {items.map((item, index) => (
        <li key={item} data-anim="card" className="flex items-start gap-3.5 rounded-2xl border border-primary/10 bg-card p-4">
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-xs font-extrabold text-primary tabular-nums", PASTELS[index % PASTELS.length])}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="pt-1 text-[0.9375rem] leading-snug font-medium text-primary/90">
            <InlineBold text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Skills and outcomes: a compact two-column tick list. */
function TickList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} data-anim="card" className="flex items-start gap-3 text-base leading-snug text-primary/90">
          <Check aria-hidden className="light-ctx mt-0.5 size-5 shrink-0 rounded-full bg-eit-accent/30 p-0.5 text-primary" />
          <InlineBold text={item} />
        </li>
      ))}
    </ul>
  );
}

/** Careers as pastel pills. */
function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item, index) => (
        <li key={item} data-anim="card" className={cn("rounded-full px-4 py-2 text-sm font-bold text-primary", PASTELS[index % PASTELS.length])}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Links({ links }: { links: { title: string; href: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.title} data-anim="card">
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-2xl border border-primary/10 bg-card p-4 text-[0.9375rem] font-semibold text-primary transition-colors hover:bg-eit-surface">
            {link.title}
            <ExternalLink aria-hidden className="size-4 shrink-0 text-primary/60 transition-transform group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const isShortList = (nav: string) => ["Careers"].includes(nav);
const isTickList = (nav: string) => ["Skills", "Outcomes"].includes(nav);

/** The blocks of one section, in the order they were written. */
function Blocks({ blocks, nav }: { blocks: LabBlock[]; nav: string }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if ("p" in block) {
          return (
            <p key={index} className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
              <InlineBold text={block.p} />
            </p>
          );
        }
        if ("h" in block) return <h3 key={index} className="pt-4 text-xl font-extrabold tracking-tight text-primary">{block.h}</h3>;
        if ("links" in block) return <Links key={index} links={block.links} />;
        if (block.ul.length === 1 && block.ul[0].length > 140) {
          return (
            <p key={index} className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
              <InlineBold text={block.ul[0]} />
            </p>
          );
        }
        if (isShortList(nav)) return <Pills key={index} items={block.ul} />;
        if (isTickList(nav)) return <TickList key={index} items={block.ul} />;
        return <TileList key={index} items={block.ul} columns={block.ul.length > 6 ? 3 : 2} />;
      })}
    </div>
  );
}

/** Grouped lists (benefits, courses by theme) as pastel cards. */
function Groups({ groups }: { groups: { title: string; items: string[] }[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {groups.map((group, index) => (
        <section key={group.title} data-anim="card" className={cn("rounded-3xl p-6 text-primary sm:p-7", PASTELS[index % PASTELS.length])}>
          <h3 className="text-xl font-extrabold tracking-tight">{group.title}</h3>
          <ul className="mt-4 space-y-2.5">
            {group.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** The lab's flagship programme: one large panel with the description on the left and the curriculum on the right. */
function Program({ section, accent }: { section: LabSection; accent: string }) {
  const blocks = section.blocks ?? [];
  // Split at the sub-headings the PDF uses ("Official … Curriculum", "Course Includes").
  const parts: { heading?: string; blocks: LabBlock[] }[] = [{ blocks: [] }];
  for (const block of blocks) {
    if ("h" in block) parts.push({ heading: block.h, blocks: [] });
    else parts[parts.length - 1].blocks.push(block);
  }
  const [intro, ...rest] = parts;
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <article data-anim="card" className="light-ctx rounded-[2rem] p-7 text-primary sm:p-9" style={{ backgroundColor: accent }}>
        <p className="text-xs font-bold tracking-[0.14em] uppercase opacity-70">Flagship programme</p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{section.title}</h3>
        <div className="mt-5 space-y-4">
          {intro.blocks.map((block, index) =>
            "p" in block ? (
              <p key={index} className="text-base leading-relaxed text-primary/85">
                <InlineBold text={block.p} />
              </p>
            ) : "ul" in block ? (
              <ul key={index} className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {block.ul.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.9375rem] leading-snug">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null,
          )}
        </div>
      </article>
      <div className="space-y-5">
        {rest.map((part) => (
          <section key={part.heading} data-anim="card" className="rounded-[2rem] border border-primary/10 bg-card p-6 sm:p-7">
            <h3 className="text-lg font-extrabold tracking-tight text-primary">{part.heading}</h3>
            <div className="mt-3 space-y-3">
              {part.blocks.map((block, index) =>
                "p" in block ? (
                  <p key={index} className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                    <InlineBold text={block.p} />
                  </p>
                ) : "ul" in block ? (
                  <ol key={index} className="grid gap-x-5 gap-y-1.5 sm:grid-cols-2">
                    {block.ul.map((item, i) => (
                      <li key={item} className="flex gap-2.5 border-b border-primary/10 py-2 text-sm leading-snug text-primary/90">
                        <span className="text-xs font-bold text-eit-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        {item}
                      </li>
                    ))}
                  </ol>
                ) : null,
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

interface LabContentProps {
  centre: CentreView;
  trainings: Training[];
  others: CentreView[];
}

/** The body of a lab page that has real content: overview, vision, every section from the lab's write-up, trainings and more labs. */
export function LabContent({ centre, trainings, others }: LabContentProps) {
  const sections = centre.sections ?? [];
  const overview = sections.find((s) => s.nav === "Overview");
  const rest = sections.filter((s) => s !== overview);
  const program = trainings.find((t) => t.kind === "program");
  const certifications = trainings.filter((t) => t !== program);
  const navItems = [
    ...(overview ? [{ id: "overview", label: "Overview" }] : []),
    ...rest.map((s) => ({ id: s.id, label: s.nav })),
    ...(trainings.length ? [{ id: "trainings", label: `Trainings (${trainings.length})` }] : []),
  ];
  // De-duplicate nav labels that repeat (e.g. two "Courses" sections).
  const seen = new Set<string>();
  const nav = navItems.filter((item) => (seen.has(item.label) ? false : (seen.add(item.label), true)));
  const careers = sections.find((s) => s.nav === "Careers");
  const careerCount = careers?.blocks?.flatMap((b) => ("ul" in b ? b.ul : [])).length ?? 0;
  const stats = [
    { value: trainings.length, label: "Trainings" },
    ...(careerCount ? [{ value: careerCount, label: "Career paths" }] : []),
    { value: sections.length, label: "Topics covered" },
  ].filter((s) => s.value > 0);

  return (
    <>
      <LabNav items={nav} accent={centre.accent} />

      {overview && (
        <div id="overview" className="scroll-mt-32">
          <PageSection name="default" bg="white" className="!py-12 lg:!py-16">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div className="space-y-5 lg:sticky lg:top-40">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] [container-type:inline-size]">
                  <SmartImage image={centre.image} accent={centre.accent} label={centre.name.slice(0, 2).toUpperCase()} sizes="(min-width: 1024px) 40vw, 90vw" />
                  {centre.partner && (
                    <span className="light-ctx absolute top-4 left-4 rounded-full bg-card/95 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-primary uppercase shadow-sm">
                      {centre.partner} partner lab
                    </span>
                  )}
                </div>
                <dl className="grid grid-cols-3 gap-3">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className={cn("rounded-2xl p-4 text-primary", PASTELS[index % PASTELS.length])}>
                      <dt className="sr-only">{stat.label}</dt>
                      <dd className="text-3xl leading-none font-extrabold tabular-nums">{stat.value}</dd>
                      <p aria-hidden className="mt-1.5 text-xs leading-tight font-semibold opacity-80">{stat.label}</p>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="space-y-6">
                {centre.vision && (
                  <figure className="light-ctx relative overflow-hidden rounded-[2rem] p-7 text-primary sm:p-9" style={{ backgroundColor: centre.accent }}>
                    <Quote aria-hidden className="absolute top-5 right-6 size-14 opacity-15" />
                    <figcaption className="text-xs font-bold tracking-[0.14em] uppercase opacity-70">Our vision</figcaption>
                    <blockquote className="mt-3 text-xl leading-snug font-bold sm:text-2xl">{centre.vision}</blockquote>
                  </figure>
                )}
                <Blocks blocks={overview.blocks ?? []} nav="Overview" />
              </div>
            </div>
          </PageSection>
        </div>
      )}

      {rest.map((section, index) => (
        <div key={section.id} id={section.id} className="scroll-mt-32">
          <PageSection name="default" bg={index % 2 === 0 ? "surface" : "white"} eyebrow={section.nav} title={[section.title.replace(/\?$/, "")]} className="!py-12 lg:!py-16">
            {section.kind === "program" ? (
              <Program section={section} accent={centre.accent} />
            ) : section.groups ? (
              <Groups groups={section.groups} />
            ) : (
              <Blocks blocks={section.blocks ?? []} nav={section.nav} />
            )}
          </PageSection>
        </div>
      ))}

      {trainings.length > 0 && (
        <div id="trainings" className="scroll-mt-32">
          <PageSection name="default" bg={rest.length % 2 === 0 ? "surface" : "white"} eyebrow="Trainings" title={["Trainings at", centre.partner ? `${centre.partner} lab` : centre.name]} className="!py-12 lg:!py-16">
            {program && (
              <Link href={`/training/${program.slug}`} data-anim="card" className="light-ctx group mb-6 flex flex-col gap-4 rounded-[2rem] p-7 text-primary sm:flex-row sm:items-center sm:justify-between sm:p-9" style={{ backgroundColor: centre.accent }}>
                <span className="max-w-2xl">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase opacity-70">Flagship programme</span>
                  <span className="mt-1.5 block text-2xl font-extrabold tracking-tight">{program.title}</span>
                  <span className="mt-2 line-clamp-2 block text-[0.9375rem] leading-relaxed opacity-85">{program.summary}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">
                  View programme
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            )}
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {certifications.map((training) => (
                <TrainingCard key={training.id} training={training} accent={centre.accent} compact />
              ))}
            </ul>
          </PageSection>
        </div>
      )}

      {centre.closing && (
        <section className="light-ctx bg-primary py-14 text-center text-white">
          <p className="mx-auto max-w-3xl px-5 text-[clamp(1.35rem,2.6vw,2rem)] leading-snug font-extrabold tracking-tight">{centre.closing}</p>
        </section>
      )}

      <PageSection name="default" bg={centre.closing ? "white" : trainings.length || rest.length % 2 ? "white" : "surface"} eyebrow="More labs" title={["Explore", "more labs"]} className="!py-12 lg:!py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.id} data-anim="card">
              <Link href={other.href || "/centres"} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-primary/10 p-4 transition-colors hover:bg-eit-surface" style={{ borderLeft: `6px solid ${other.accent}` }}>
                <span className="text-base font-bold text-primary">{other.name}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/centres" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
          Explore all labs
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </PageSection>
    </>
  );
}
