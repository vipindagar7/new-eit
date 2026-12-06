import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Download, FileText, FlaskConical, GraduationCap, Library, Microscope } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { academicCalendar, currentSessionId, entryTypes } from "@/lib/data/academics/academic-calendar";
import { departments } from "@/lib/data/departments/departments";
import { programLevelLabel, programs } from "@/lib/data/programs/programs";
import { getSeoMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const path = "/academics";

export const generateMetadata = () => getSeoMetadata(path);

const chip: Record<string, string> = { academic: "bg-eit-mist", exam: "bg-eit-peach", holiday: "bg-eit-rose", break: "bg-eit-sand", event: "bg-eit-sage" };
const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

const resources = [
  { href: "/academics/calendar", label: "Academic Calendar", description: "Month view and PDF download.", icon: CalendarDays },
  { href: "/academics/circulars", label: "Circulars", description: "Notices and circulars for students.", icon: FileText },
  { href: "/campus-life/library", label: "Library", description: "Books, journals and e-resources.", icon: Library },
  { href: "/centres", label: "Centres of Excellence", description: "Industry-partnered labs.", icon: FlaskConical },
  { href: "/training", label: "Trainings and workshops", description: "Conducted by the PDD.", icon: BookOpen },
  { href: "/research", label: "Research and Innovation", description: "Papers, patents, IIC, EDC and IPR.", icon: Microscope },
];

/** Academics hub: what's coming up on the calendar, the programmes, the departments, and academic resources. */
export default function Page() {
  const session = academicCalendar.sessions.find((s) => s.id === currentSessionId(academicCalendar.sessions));
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = (session?.entries ?? [])
    .filter((e) => (e.endDate ?? e.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 6);

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Academics"
        title={["Academic", "Resources"]}
        description="Programmes, departments, the academic calendar, circulars and the centres that support teaching and research across EIT."
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "calendar",
            node: session && (
              <PageSection name="default" eyebrow="Academic calendar" title={["Coming", "up"]}>
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <ul className="divide-y divide-primary/10 overflow-hidden rounded-2xl border border-primary/10 bg-card">
                    {(upcoming.length > 0 ? upcoming : session.entries.slice(-6)).map((e) => (
                      <li key={e.title + e.date} data-anim="row" className="flex items-center gap-4 px-5 py-4">
                        <div className="w-16 shrink-0 text-center">
                          <p className="text-lg leading-none font-extrabold text-primary">{fmt(e.date).split(" ")[0]}</p>
                          <p className="mt-1 text-xs font-semibold text-muted-foreground uppercase">{fmt(e.date).split(" ")[1]}</p>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-primary">{e.title}</p>
                          <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span className={cn("light-ctx rounded-full px-2 py-0.5 font-semibold text-primary", chip[e.type])}>{entryTypes.find((t) => t.id === e.type)?.label}</span>
                            {e.endDate && e.endDate !== e.date && <span>until {fmt(e.endDate)}</span>}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div data-anim="card" className="light-ctx flex flex-col justify-between gap-6 rounded-2xl bg-eit-mist p-7 text-primary">
                    <div>
                      <CalendarDays aria-hidden className="size-8" />
                      <p className="mt-4 text-2xl font-extrabold tracking-tight">{session.title}</p>
                      {session.semesters && <p className="mt-1 text-sm font-medium opacity-80">{session.semesters}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link href="/academics/calendar" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white">
                        Full calendar
                        <ArrowRight aria-hidden className="size-4" />
                      </Link>
                      <a href={`/academics/calendar/pdf?session=${session.id}`} download data-no-transition className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary">
                        <Download aria-hidden className="size-4" />
                        PDF
                      </a>
                    </div>
                  </div>
                </div>
              </PageSection>
            ),
          },
          {
            slug: "programmes",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Programmes" title={["What you can", "study"]}>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {programs.map((program) => (
                    <li key={program.slug} data-anim="card">
                      <Link href={`/programs/${program.slug}`} className="group flex h-full flex-col rounded-2xl border border-primary/10 bg-card p-6 transition-colors hover:border-primary/25">
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-2xl font-extrabold tracking-tight text-primary">{program.name}</span>
                          <span className="rounded-full bg-eit-surface px-2.5 py-1 text-xs font-semibold text-primary/80">{programLevelLabel[program.level]}</span>
                        </span>
                        <span className="mt-1 text-sm font-medium text-muted-foreground">{program.fullName}</span>
                        {program.tagline && <span className="mt-4 text-sm text-primary/80 italic">{program.tagline}</span>}
                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary">
                          Programme details
                          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "departments",
            node: (
              <PageSection name="default" eyebrow="Departments" title={["Our", "departments"]}>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {departments.map((d) => (
                    <li key={d.slug} data-anim="card">
                      <Link href={`/departments/${d.slug}`} className="group flex h-full items-center gap-3 rounded-2xl border border-primary/10 bg-card p-4 transition-colors hover:border-primary/25">
                        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-eit-mist text-xs font-extrabold text-primary light-ctx">
                          {d.shortName}
                        </span>
                        <span className="min-w-0 text-sm leading-snug font-semibold text-primary">{d.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Resources" title={["Find what", "you need"]}>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {resources.map(({ href, label, description, icon: Icon }) => (
                    <li key={href} data-anim="card">
                      <Link href={href} className="group flex h-full items-start gap-4 rounded-2xl border border-primary/10 bg-card p-6 transition-colors hover:border-primary/25 hover:bg-eit-surface">
                        <span aria-hidden className="light-ctx grid size-11 shrink-0 place-items-center rounded-xl bg-eit-mist text-primary">
                          <Icon className="size-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-lg font-semibold text-primary">{label}</span>
                          <span className="mt-1 block text-sm text-muted-foreground">{description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap aria-hidden className="size-4" />
                  Affiliated to GGSIPU, New Delhi and approved by AICTE.
                </p>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
