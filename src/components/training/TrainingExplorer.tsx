"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Award, BookOpenCheck, CalendarClock, CalendarDays, Clock, GraduationCap, MapPin, Radio, Sparkles, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ types (all plain data from the server page) */

export interface ExplorerLab {
  slug: string;
  name: string;
  partner?: string;
  logo?: string;
  accent: string;
  hasPage: boolean;
}

export interface ExplorerLive {
  id: string;
  title: string;
  company: string;
  eligibility: string;
  years: string[];
  registration: string | null;
  duration: string | null;
  mode: string | null;
  status: string | null;
  spoc: string | null;
  centre: string | null;
}

export interface ExplorerCourse {
  slug: string;
  title: string;
  centre: string;
  kind: string;
  summary?: string;
}

export interface ExplorerCert {
  centre: string;
  partner: string;
  certifications: string;
}

export interface ExplorerPlanRow {
  programme: string;
  semester: string;
  skills: string[];
}

export interface ExplorerOffline {
  programme: string;
  eligibility: string;
  area: string;
  trainer: string;
  centre: string | null;
}

export interface ExplorerConducted {
  id: string;
  title: string;
  type: "Training" | "Workshop" | "Seminar";
  date?: string;
  endDate?: string;
  summary?: string;
  provider?: string;
  audience?: string;
  href: string;
}

interface Props {
  labs: ExplorerLab[];
  live: ExplorerLive[];
  courses: ExplorerCourse[];
  certs: ExplorerCert[];
  plan: ExplorerPlanRow[];
  offline: ExplorerOffline[];
  conducted: ExplorerConducted[];
}

const TABS = [
  { id: "upcoming", label: "Upcoming", icon: CalendarClock },
  { id: "live", label: "Live now", icon: Radio },
  { id: "coe", label: "By Centre of Excellence", icon: Award },
  { id: "semester", label: "Semester-wise", icon: GraduationCap },
  { id: "offline", label: "Offline & trainers", icon: UserRound },
  { id: "workshops", label: "Workshops & seminars", icon: BookOpenCheck },
] as const;
type TabId = (typeof TABS)[number]["id"];

/** Programme names in the data → their programme page. */
const PROGRAMME_LINKS: [RegExp, string, string][] = [
  [/\bm\.?tech\b/i, "/programs/mtech", "M.Tech"],
  [/\bb\.?tech\b/i, "/programs/btech", "B.Tech"],
  [/\bmca\b/i, "/programs/mca", "MCA"],
  [/\bbca\b/i, "/programs/bca", "BCA"],
  [/\bmba\b/i, "/programs/mba", "MBA"],
  [/\bbba\b/i, "/programs/bba", "BBA"],
];
const programmeLinks = (text: string) => PROGRAMME_LINKS.filter(([re]) => re.test(text)).map(([, href, label]) => ({ label, href }));

const fmt = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function statusStyle(status: string | null) {
  const s = (status ?? "").toLowerCase();
  if (s.startsWith("open")) return "bg-emerald-100 text-emerald-800 ring-emerald-300";
  if (s.startsWith("clos")) return "bg-slate-100 text-slate-600 ring-slate-300";
  if (s.startsWith("done")) return "bg-sky-100 text-sky-800 ring-sky-300";
  if (s.startsWith("upcoming")) return "bg-violet-100 text-violet-800 ring-violet-300";
  return "bg-eit-butter text-primary ring-amber-300";
}

/**
 * The /training page: one place for every training, correlated with its Centre of Excellence and the programmes it
 * is open to. Tabs are client-side (no reload), so filtering never leaves cards hidden behind scroll animations.
 */
export function TrainingExplorer({ labs, live, courses, certs, plan, offline, conducted }: Props) {
  const [tab, setTab] = useState<TabId>(live.some((t) => t.status === "Upcoming") ? "upcoming" : "live");
  const [year, setYear] = useState<"all" | "1st year" | "2nd year onwards">("all");
  const [lab, setLab] = useState<string>("all");
  const [kind, setKind] = useState<"all" | "Workshop" | "Seminar" | "Training">("all");

  // Deep links: /training?tab=coe&lab=cisco
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("tab") as TabId | null;
    if (t && TABS.some((x) => x.id === t)) setTab(t);
    const l = q.get("lab");
    if (l) setLab(l);
  }, []);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    q.set("tab", tab);
    if (tab === "coe" && lab !== "all") q.set("lab", lab);
    else q.delete("lab");
    q.delete("type");
    window.history.replaceState(null, "", `${window.location.pathname}?${q.toString()}`);
  }, [tab, lab]);

  const labBySlug = useMemo(() => Object.fromEntries(labs.map((l) => [l.slug, l])), [labs]);
  const upcoming = live.filter((t) => t.status === "Upcoming");
  const current = live.filter((t) => t.status !== "Upcoming");
  const counts: Record<TabId, number> = {
    upcoming: upcoming.length,
    live: current.length,
    coe: labs.filter((l) => courses.some((c) => c.centre === l.slug) || certs.some((c) => c.centre === l.slug) || live.some((t) => t.centre === l.slug)).length,
    semester: plan.length,
    offline: offline.length,
    workshops: conducted.length,
  };

  return (
    <div>
      {/* Tabs */}
      <div role="tablist" aria-label="Training views" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {TABS.map((t) => {
          const on = t.id === tab;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => setTab(t.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
                on ? "border-primary bg-primary text-white shadow-[0_12px_24px_-14px_rgba(23,50,77,0.8)]" : "border-primary/15 bg-card text-primary hover:bg-eit-surface",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {t.label}
              <span className={cn("rounded-full px-1.5 text-xs tabular-nums", on ? "bg-white/15" : "bg-primary/5")}>{counts[t.id]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {tab === "upcoming" && (
          <>
            <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
              Starting soon. Dates, duration and registration details are announced by the Training &amp; Placement cell — watch this space or ask your SPOC.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {upcoming.map((t) => (
                <LiveCard key={t.id} item={t} lab={t.centre ? labBySlug[t.centre] : undefined} />
              ))}
            </ul>
          </>
        )}

        {tab === "live" && (
          <>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {(["all", "1st year", "2nd year onwards"] as const).map((y) => (
                <button key={y} type="button" onClick={() => setYear(y)} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold capitalize", year === y ? "bg-eit-butter text-primary" : "bg-primary/5 text-primary/75 hover:bg-primary/10")}>
                  {y === "all" ? "All students" : y}
                </button>
              ))}
              <span className="ml-auto inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                From The Complete Student Advantage 2026–27
              </span>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {current
                .filter((t) => year === "all" || t.years.includes(year))
                .map((t) => (
                <LiveCard key={t.id} item={t} lab={t.centre ? labBySlug[t.centre] : undefined} />
              ))}
            </ul>
          </>
        )}

        {tab === "coe" && (
          <CoeView labs={labs} lab={lab} setLab={setLab} courses={courses} certs={certs} live={live} offline={offline} />
        )}

        {tab === "semester" && <SemesterView plan={plan} />}

        {tab === "offline" && (
          <ul className="grid gap-4 sm:grid-cols-2">
            {offline.map((o, i) => {
              const l = o.centre ? labBySlug[o.centre] : undefined;
              return (
                <li key={o.area} className="relative flex gap-5 overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card p-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl text-xl font-black text-primary" style={{ backgroundColor: l?.accent ?? "#F6E0C8" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold text-primary">{o.area}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{o.programme} · {o.eligibility}</p>
                    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1 text-sm font-semibold text-primary">
                      <UserRound aria-hidden className="size-4" /> Trainer: {o.trainer}
                    </p>
                    {l && <LabChip lab={l} className="mt-3" />}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {tab === "workshops" && (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              {(["all", "Workshop", "Seminar", "Training"] as const).map((k) => {
                const n = k === "all" ? conducted.length : conducted.filter((c) => c.type === k).length;
                if (n === 0) return null;
                return (
                  <button key={k} type="button" onClick={() => setKind(k)} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold", kind === k ? "bg-eit-butter text-primary" : "bg-primary/5 text-primary/75 hover:bg-primary/10")}>
                    {k === "all" ? "All" : k === "Seminar" ? "Seminars & sessions" : `${k}s`} <span className="text-xs opacity-70">{n}</span>
                  </button>
                );
              })}
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {conducted.filter((c) => kind === "all" || c.type === kind).map((c) => (
                <li key={c.id} className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-[0_24px_44px_-28px_rgba(23,50,77,0.55)]">
                  <span aria-hidden className={cn("absolute inset-x-0 top-0 h-1.5", c.type === "Workshop" ? "bg-eit-butter" : c.type === "Seminar" ? "bg-eit-mist" : "bg-eit-sage")} />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">{c.type}</span>
                    {c.date && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                        <CalendarDays aria-hidden className="size-3.5" />
                        {fmt(c.date)}
                        {c.endDate && c.endDate !== c.date ? ` – ${fmt(c.endDate)}` : ""}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg leading-snug font-extrabold tracking-tight text-primary">
                    <Link href={c.href} className="after:absolute after:inset-0">
                      {c.title}
                    </Link>
                  </h3>
                  {c.summary && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>}
                  {(c.provider || c.audience) && <p className="mt-auto pt-4 text-xs font-semibold text-primary/70">{[c.provider, c.audience].filter(Boolean).join(" · ")}</p>}
                  <ArrowUpRight aria-hidden className="absolute top-5 right-5 size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ pieces */

function LabLogo({ lab, className }: { lab: ExplorerLab; className?: string }) {
  return lab.logo ? (
    <span className={cn("inline-flex items-center rounded-xl bg-white px-2.5 ring-1 ring-primary/10", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={lab.logo} alt={`${lab.partner ?? lab.name} logo`} className="h-full max-h-7 w-auto max-w-[7rem] object-contain" loading="lazy" />
    </span>
  ) : (
    <span className={cn("inline-flex items-center rounded-xl bg-white px-2.5 text-xs font-black text-primary ring-1 ring-primary/10", className)}>{lab.partner ?? lab.name}</span>
  );
}

function LabChip({ lab, className }: { lab: ExplorerLab; className?: string }) {
  const body = (
    <>
      <span aria-hidden className="size-2 rounded-full" style={{ backgroundColor: lab.accent }} />
      {lab.name}
    </>
  );
  return lab.hasPage ? (
    <Link href={`/centres/${lab.slug}`} className={cn("relative z-10 inline-flex items-center gap-1.5 rounded-full border border-primary/15 px-2.5 py-1 text-xs font-semibold text-primary hover:bg-eit-surface", className)}>
      {body}
    </Link>
  ) : (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-primary/15 px-2.5 py-1 text-xs font-semibold text-primary", className)}>{body}</span>
  );
}

function LiveCard({ item, lab }: { item: ExplorerLive; lab?: ExplorerLab }) {
  const progs = programmeLinks(item.eligibility);
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 bg-card transition-all hover:-translate-y-1 hover:shadow-[0_24px_44px_-28px_rgba(23,50,77,0.55)]">
      <div className="flex items-start justify-between gap-3 p-5 pb-0">
        {lab ? <LabLogo lab={lab} className="h-10" /> : <span className="inline-flex h-10 items-center rounded-xl bg-primary/5 px-3 text-xs font-extrabold text-primary">{item.company}</span>}
        {item.status && <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold ring-1", statusStyle(item.status))}>{item.status}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug font-extrabold tracking-tight text-primary">{item.title}</h3>
        <p className="mt-1 text-sm font-semibold text-primary/70">{item.company}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
          {item.registration && (
            <div className="rounded-xl bg-eit-surface px-3 py-2">
              <dt className="flex items-center gap-1 font-semibold text-muted-foreground"><CalendarDays aria-hidden className="size-3.5" /> Registration</dt>
              <dd className="mt-0.5 font-bold text-primary">{item.registration}</dd>
            </div>
          )}
          {item.duration && (
            <div className="rounded-xl bg-eit-surface px-3 py-2">
              <dt className="flex items-center gap-1 font-semibold text-muted-foreground"><Clock aria-hidden className="size-3.5" /> Duration</dt>
              <dd className="mt-0.5 font-bold text-primary">{item.duration}</dd>
            </div>
          )}
          {item.mode && (
            <div className="rounded-xl bg-eit-surface px-3 py-2">
              <dt className="flex items-center gap-1 font-semibold text-muted-foreground"><MapPin aria-hidden className="size-3.5" /> Mode</dt>
              <dd className="mt-0.5 font-bold text-primary">{item.mode}</dd>
            </div>
          )}
          {item.spoc && (
            <div className="rounded-xl bg-eit-surface px-3 py-2">
              <dt className="flex items-center gap-1 font-semibold text-muted-foreground"><UserRound aria-hidden className="size-3.5" /> SPOC</dt>
              <dd className="mt-0.5 font-bold text-primary">{item.spoc}</dd>
            </div>
          )}
        </dl>
        <div className="mt-auto pt-4">
          <p className="text-xs text-muted-foreground">
            Open to: <span className="font-semibold text-primary">{item.eligibility}</span> · {item.years.join(" & ")}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lab && <LabChip lab={lab} />}
            {progs.map((p) => (
              <Link key={p.href} href={p.href} className="relative z-10 rounded-full bg-primary/5 px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/10">
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

function CoeView({ labs, lab, setLab, courses, certs, live, offline }: { labs: ExplorerLab[]; lab: string; setLab: (s: string) => void; courses: ExplorerCourse[]; certs: ExplorerCert[]; live: ExplorerLive[]; offline: ExplorerOffline[] }) {
  const withData = labs.filter((l) => courses.some((c) => c.centre === l.slug) || certs.some((c) => c.centre === l.slug) || live.some((t) => t.centre === l.slug) || offline.some((o) => o.centre === l.slug));
  const shown = lab === "all" ? withData : withData.filter((l) => l.slug === lab);
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        <button type="button" onClick={() => setLab("all")} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold", lab === "all" ? "bg-eit-butter text-primary" : "bg-primary/5 text-primary/75 hover:bg-primary/10")}>
          All labs
        </button>
        {withData.map((l) => (
          <button key={l.slug} type="button" onClick={() => setLab(l.slug)} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold", lab === l.slug ? "bg-eit-butter text-primary" : "bg-primary/5 text-primary/75 hover:bg-primary/10")}>
            {l.partner ?? l.name}
          </button>
        ))}
      </div>
      <div className="space-y-6">
        {shown.map((l) => {
          const cert = certs.find((c) => c.centre === l.slug);
          const items = courses.filter((c) => c.centre === l.slug);
          const liveHere = live.filter((t) => t.centre === l.slug);
          const offHere = offline.filter((o) => o.centre === l.slug);
          return (
            <section key={l.slug} aria-labelledby={`lab-${l.slug}`} className="overflow-hidden rounded-[1.75rem] border border-primary/10 bg-card">
              <header className="flex flex-wrap items-center gap-4 p-5 sm:p-6" style={{ backgroundColor: l.accent }}>
                <LabLogo lab={l} className="h-12" />
                <div className="min-w-0 flex-1">
                  <h3 id={`lab-${l.slug}`} className="text-xl font-extrabold tracking-tight text-primary">{l.name}</h3>
                  {cert && (
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary/80">
                      <Award aria-hidden className="size-4" /> {cert.certifications}
                    </p>
                  )}
                </div>
                {l.hasPage && (
                  <Link href={`/centres/${l.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-white/85">
                    Visit the lab <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                )}
              </header>
              <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
                {liveHere.map((t) => (
                  <div key={t.id} className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold tracking-wide text-emerald-700 uppercase"><Radio aria-hidden className="size-3.5" /> {t.status === "Upcoming" ? "Upcoming" : `Live · ${t.status ?? "Open"}`}</p>
                    <p className="mt-1.5 font-bold text-primary">{t.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{[t.eligibility, t.duration, t.mode].filter(Boolean).join(" · ")}</p>
                  </div>
                ))}
                {offHere.map((o) => (
                  <div key={o.area} className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                    <p className="text-[0.7rem] font-bold tracking-wide text-amber-700 uppercase">Offline programme</p>
                    <p className="mt-1.5 font-bold text-primary">{o.area}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{o.programme} · Trainer: {o.trainer}</p>
                  </div>
                ))}
                {items.map((c) => (
                  <Link key={c.slug} href={`/training/${c.slug}`} className="group rounded-2xl border border-primary/10 p-4 transition-colors hover:bg-eit-surface">
                    <p className="text-[0.7rem] font-bold tracking-wide text-primary/60 uppercase">{c.kind === "certification" ? "Certification" : c.kind === "program" ? "Programme" : "Course"}</p>
                    <p className="mt-1.5 font-bold text-primary group-hover:underline">{c.title}</p>
                    {c.summary && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.summary}</p>}
                  </Link>
                ))}
                {liveHere.length + offHere.length + items.length === 0 && (
                  <p className="text-sm text-muted-foreground sm:col-span-2 lg:col-span-3">
                    <Sparkles aria-hidden className="mr-1.5 inline size-4" />
                    Certification track listed above; individual trainings will be added soon.
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function SemesterView({ plan }: { plan: ExplorerPlanRow[] }) {
  const programmes = [...new Set(plan.map((p) => p.programme))];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {programmes.map((prog) => {
        // The same semester can come from two sources (e.g. two "All Students" rows): merge them into one step.
        const rows: ExplorerPlanRow[] = [];
        for (const p of plan.filter((x) => x.programme === prog)) {
          const same = rows.find((r) => r.semester === p.semester);
          if (same) same.skills = [...new Set([...same.skills, ...p.skills])];
          else rows.push({ ...p, skills: [...p.skills] });
        }
        const link = programmeLinks(prog)[0];
        return (
          <section key={prog} className="rounded-[1.5rem] border border-primary/10 bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold tracking-tight text-primary">{prog}</h3>
              {link && (
                <Link href={link.href} className="inline-flex items-center gap-1 text-xs font-semibold text-primary/70 hover:text-primary">
                  Programme <ArrowUpRight aria-hidden className="size-3.5" />
                </Link>
              )}
            </div>
            <ol className="relative mt-4 space-y-4 border-l-2 border-dashed border-primary/15 pl-5">
              {rows.map((r) => (
                <li key={r.semester} className="relative">
                  <span aria-hidden className="absolute top-1 -left-[1.66rem] size-3 rounded-full bg-primary ring-4 ring-card" />
                  <p className="text-sm font-bold text-primary">{r.semester}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {r.skills.map((s) => (
                      <li key={s} className="rounded-full bg-eit-mist px-2.5 py-1 text-xs font-semibold text-primary">{s}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
