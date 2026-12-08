import { InlineBold } from "@/components/ui/InlineBold";
import { formatDay } from "@/lib/dates";
import { reportMissing } from "@/lib/missing-data";

export interface LegalDoc {
  title: string;
  updated?: string;
  intro?: string[];
  sections: { id: string; heading: string; body?: string[]; list?: string[]; body_after?: string[] }[];
}

/** A policy page: "on this page" contents on the left (sticky), numbered sections on the right. Empty sections are skipped and logged. */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const sections = doc.sections.filter((s) => {
    const has = Boolean(s.body?.length || s.list?.length || s.body_after?.length);
    if (!has) reportMissing(doc.title, s.heading);
    return has;
  });

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
      <nav aria-label="On this page" className="hidden lg:block">
        <div className="sticky top-28">
          <p className="text-xs font-bold tracking-[0.16em] text-primary/60 uppercase">On this page</p>
          <ol className="mt-4 space-y-1 border-l border-primary/15">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-primary/75 hover:border-primary hover:text-primary">
                  {i + 1}. {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <article className="max-w-3xl text-base leading-relaxed text-primary/85">
        {doc.updated && <p className="text-sm font-semibold text-muted-foreground">Last updated: {formatDay(doc.updated)}</p>}
        {doc.intro?.map((p) => (
          <p key={p} className="mt-4 text-lg">
            {p}
          </p>
        ))}
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
            <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-primary sm:text-2xl">
              <span className="text-sm font-extrabold text-eit-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {s.heading}
            </h2>
            {s.body?.map((p) => (
              <p key={p} className="mt-4">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-4 space-y-2.5">
                {s.list.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-eit-accent" />
                    <InlineBold text={item} />
                  </li>
                ))}
              </ul>
            )}
            {s.body_after?.map((p) => (
              <p key={p} className="mt-4 font-semibold text-primary">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
