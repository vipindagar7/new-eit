import { Check, ExternalLink, FileText } from "lucide-react";
import type { ResearchCell } from "@/types/data/research/cells";

/** Focus/functions/objectives lists, documents and useful links for an IIC / EDC / IPR cell page. */
export function ResearchCellDetails({ cell }: { cell?: ResearchCell | null }) {
  if (!cell) return null;
  const sections = cell.sections ?? [];
  const resources = [...(cell.documents ?? []).map((d) => ({ ...d, doc: true })), ...(cell.links ?? []).map((l) => ({ ...l, doc: false }))];
  if (sections.length === 0 && resources.length === 0) return null;

  return (
    <div className="mt-10 space-y-10">
      {sections.length > 0 && (
        <div className={`grid gap-6 ${sections.length > 1 ? "xl:grid-cols-2" : ""}`}>
          {sections.map((section) => (
            <section key={section.heading} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6 sm:p-7">
              <h3 className="text-lg font-bold text-primary">{section.heading}</h3>
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-primary/85">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 rounded-full bg-eit-accent/25 p-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      {resources.length > 0 && (
        <section data-anim="card">
          <h3 className="mb-4 text-lg font-bold text-primary">Documents and links</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {resources.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-3 rounded-xl border border-primary/15 bg-card px-4 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-eit-accent hover:bg-eit-accent/10">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-eit-surface">
                    {r.doc ? <FileText className="size-4" /> : <ExternalLink className="size-4" />}
                  </span>
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
