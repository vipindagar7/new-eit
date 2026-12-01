import { Check, Download, FlaskConical, GraduationCap } from "lucide-react";
import type { DepartmentContent, Issue } from "@/data/departments/content";
import { cn } from "@/lib/utils";

const card = "rounded-2xl border border-primary/10 bg-card p-6";

/** Shown for any part of the department data set that is null (not available yet). */
export function NotAvailable({ what }: { what: string }) {
  return (
    <div data-anim="card" className="rounded-2xl border border-dashed border-primary/25 bg-eit-surface/60 p-6">
      <p className="text-base font-bold text-primary">{what}: not available yet</p>
      <p className="mt-1 text-sm text-muted-foreground">This information will be added by the department soon.</p>
    </div>
  );
}

function Heading({ children }: { children: string }) {
  return <h2 className="text-2xl font-extrabold tracking-tight text-primary">{children}</h2>;
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} data-anim="card" className="flex gap-3 rounded-2xl bg-eit-surface p-4 text-base leading-relaxed text-primary/85">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white tabular-nums">{index + 1}</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Points({ intro, points }: { intro: string; points: { title: string; text: string }[] }) {
  return (
    <div>
      <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {points.map((point, index) => (
          <li key={point.title} data-anim="card" className={card}>
            <span className="text-sm font-bold tracking-wide text-eit-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <p className="mt-1 text-lg font-bold text-primary">{point.title}</p>
            {point.text && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Magazine / newsletter issues as cards. The download button appears once an issue has a `file`. */
function IssueCards({ issues }: { issues: Issue[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {issues.map((issue) => (
        <li key={issue.id} data-anim="card" className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-card">
          <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-primary to-[#2a5580] p-6 text-center text-white">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-eit-accent uppercase">{issue.issue}</p>
              <p className="mt-2 text-2xl leading-tight font-extrabold tracking-tight">{issue.title}</p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 p-5">
            {issue.summary && <p className="text-sm leading-relaxed text-muted-foreground">{issue.summary}</p>}
            {issue.file ? (
              <a href={issue.file} download className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                <Download aria-hidden className="size-4" />
                Download PDF
              </a>
            ) : (
              <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-eit-surface px-4 py-2 text-sm font-semibold text-primary/55">PDF will be added soon</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * The body of one department sub-page, picked by the section's slug. Every piece of wording comes from
 * data.js (departments.content). Returns null when the department has nothing for that kind of section.
 */
export function DepartmentSectionContent({ slug, content }: { slug: string; content: DepartmentContent | undefined }) {
  if (!content) return null;

  switch (slug) {
    case "vision":
      return content.vision ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <article data-anim="card" className="rounded-3xl bg-primary p-8 text-white">
            <Heading>Vision</Heading>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{content.vision.vision}</p>
          </article>
          <article data-anim="card" className="rounded-3xl bg-eit-mist p-8 text-primary">
            <Heading>Mission</Heading>
            <ol className="mt-4 space-y-3">
              {content.vision.mission.map((point, index) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white tabular-nums">{index + 1}</span>
                  {point}
                </li>
              ))}
            </ol>
          </article>
        </div>
      ) : <NotAvailable what="Vision and mission" />;

    case "peo":
    case "pos":
      return (
        <div className="space-y-12">
          <div>
            <Heading>Program Educational Objectives (PEO)</Heading>
            {content.peo ? <Checklist items={content.peo} /> : <div className="mt-5"><NotAvailable what="PEOs" /></div>}
          </div>
          <div>
            <Heading>Program Outcomes (PO)</Heading>
            {content.pos ? <Checklist items={content.pos} /> : <div className="mt-5"><NotAvailable what="Program outcomes" /></div>}
          </div>
          <div>
            <Heading>Program Specific Outcomes (PSO)</Heading>
            {content.psos ? <Checklist items={content.psos} /> : <div className="mt-5"><NotAvailable what="PSOs" /></div>}
          </div>
        </div>
      );

    case "faculty":
      return content.faculty ? (
        <>
        {content.facultySession && <p className="mb-6 text-sm font-semibold tracking-wide text-muted-foreground uppercase">Faculty {content.facultySession} · {content.faculty.length} members</p>}
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {content.faculty.map((person) => (
            <li key={person.name} data-anim="card" className={cn(card, "flex gap-4")}>
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                <GraduationCap className="size-6" />
              </span>
              <span>
                <span className="block text-lg leading-snug font-bold text-primary">{person.name}</span>
                <span className="block text-sm font-semibold text-eit-slate">{person.designation}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{person.qualification}</span>
                {person.specialisation && <span className="block text-sm text-muted-foreground">Interests: {person.specialisation}</span>}
              </span>
            </li>
          ))}
        </ul>
      </>
      ) : <NotAvailable what="Faculty list" />;

    case "dqac":
      return content.dqac ? (
        <div className="space-y-8">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{content.dqac.intro}</p>
          <div className={cn("grid gap-5", content.dqac.activities.length > 0 && "lg:grid-cols-2")}>
            {content.dqac.activities.length > 0 && <section data-anim="card" className={card}>
              <Heading>What the cell does</Heading>
              <ul className="mt-4 space-y-3">
                {content.dqac.activities.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-primary/85">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 rounded-full bg-eit-accent/25 p-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>}
            <section data-anim="card" className={card}>
              <Heading>Members</Heading>
              <ul className="mt-4 divide-y divide-primary/10">
                {content.dqac.members.map((member) => (
                  <li key={member.name + member.role} className="flex items-center justify-between gap-4 py-3 text-base">
                    <span className="font-semibold text-primary">{member.name}</span>
                    <span className="text-sm text-muted-foreground">{member.role}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      ) : <NotAvailable what="DQAC" />;

    case "labs":
      return content.labs ? (
        <ul className="grid gap-5 sm:grid-cols-2">
          {content.labs.map((lab) => (
            <li key={lab.name} data-anim="card" className={card}>
              <FlaskConical aria-hidden className="size-7 text-eit-accent" />
              <p className="mt-3 text-xl leading-snug font-extrabold text-primary">{lab.name}</p>
              {lab.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{lab.description}</p>}
              <ul className="mt-4 flex flex-wrap gap-2">
                {lab.equipment.map((item) => (
                  <li key={item} className="rounded-full bg-eit-surface px-3 py-1 text-xs font-semibold text-primary/80">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : <NotAvailable what="Laboratories" />;

    case "magazines":
      return content.magazines ? <IssueCards issues={content.magazines} /> : <NotAvailable what="Magazines" />;

    case "newsletter":
      return content.newsletter ? <IssueCards issues={content.newsletter} /> : <NotAvailable what="Newsletters" />;

    case "teaching-learning-process":
      return content.teachingLearning ? <Points {...content.teachingLearning} /> : <NotAvailable what="Teaching-learning process" />;

    case "innovation-in-teaching-learning":
      return content.innovation ? <Points {...content.innovation} /> : <NotAvailable what="Innovation in teaching and learning" />;

    case "placement-data":
      return content.placement ? (
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{content.placement.intro}</p>
          {content.placement.stats.length > 0 && <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {content.placement.stats.map((stat, index) => (
              <div key={stat.label} data-anim="card" className={cn("rounded-2xl p-5 text-primary", ["bg-eit-mist", "bg-[#F6EBD7]", "bg-[#E4EFE6]", "bg-[#EADFF0]"][index % 4])}>
                <dd className="text-4xl leading-none font-extrabold tracking-tight">{stat.value}</dd>
                <dt className="mt-2 text-sm font-semibold">{stat.label}</dt>
              </div>
            ))}
          </dl>}
          {content.placement.table && (
            <div data-anim="card" className="mt-6 overflow-x-auto rounded-xl border border-primary/15 bg-card">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-eit-surface text-primary">
                  <tr>{content.placement.table.columns.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {content.placement.table.rows.map((row) => (
                    <tr key={row.join("|")} className="border-t border-primary/10">{row.map((cell, i) => <td key={i} className={cn("px-4 py-3 text-primary/85", i === 0 && "font-semibold text-primary")}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {content.placement.note && <p className="mt-5 text-sm text-muted-foreground">{content.placement.note}</p>}
        </div>
      ) : <NotAvailable what="Placement data" />;

    default:
      return null;
  }
}
