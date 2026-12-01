import type { CommitteeMember } from "@/types";

export interface CommitteeTableProps {
  members: CommitteeMember[];
  /** Optional caption shown in the dark title bar (same look as DataTable). */
  title?: string;
  /** Column header for `role` (defaults to "Position"). */
  roleLabel?: string;
  className?: string;
}

const lead = (role: string) => /chair|head|coordinator|convener|convenor/i.test(role);

/**
 * One table for every committee and cell (IQAC, grievance, anti-ragging, ICC, SC/ST, IIC…):
 * S.No | Name | Designation | Position. From md up it is a real table; on phones each member
 * becomes a compact row card so nothing scrolls sideways. Chairs and heads get an accent chip.
 */
export function CommitteeTable({ members, title, roleLabel = "Position", className = "" }: CommitteeTableProps) {
  const hasDesignation = members.some((m) => m.designation);
  const hasContact = members.some((m) => m.contact);

  return (
    <div className={`overflow-hidden rounded-xl border border-primary/15 bg-card shadow-sm ${className}`}>
      {title && <p className="bg-primary px-4 py-3 text-base font-semibold text-white sm:text-lg">{title}</p>}

      {/* md and up: table */}
      <table className="hidden w-full border-collapse text-left text-sm md:table lg:text-[0.9375rem]">
        <thead>
          <tr className="bg-eit-surface text-primary">
            <th scope="col" className="w-16 border-b border-primary/15 px-4 py-3 font-semibold">S.No.</th>
            <th scope="col" className="border-b border-primary/15 px-4 py-3 font-semibold">Name</th>
            {hasDesignation && <th scope="col" className="border-b border-primary/15 px-4 py-3 font-semibold">Designation</th>}
            <th scope="col" className="border-b border-primary/15 px-4 py-3 font-semibold">{roleLabel}</th>
            {hasContact && <th scope="col" className="border-b border-primary/15 px-4 py-3 font-semibold">Contact</th>}
          </tr>
        </thead>
        <tbody>
          {members.map((m, i) => (
            <tr key={i} className="border-b border-primary/10 last:border-0 odd:bg-card even:bg-eit-surface/40">
              <td className="px-4 py-3 align-top tabular-nums text-muted-foreground">{i + 1}</td>
              <td className="px-4 py-3 align-top font-semibold text-primary">{m.name}</td>
              {hasDesignation && <td className="px-4 py-3 align-top text-primary/80">{m.designation}</td>}
              <td className="px-4 py-3 align-top">
                <span className={lead(m.role) ? "inline-block rounded-full bg-eit-accent/15 px-2.5 py-0.5 text-xs font-semibold text-primary" : "text-primary/80"}>{m.role}</span>
              </td>
              {hasContact && <td className="px-4 py-3 align-top text-primary/80">{m.contact}</td>}
            </tr>
          ))}
        </tbody>
      </table>

      {/* phones: stacked rows */}
      <ol className="divide-y divide-primary/10 md:hidden">
        {members.map((m, i) => (
          <li key={i} className="flex gap-3 px-4 py-3.5 even:bg-eit-surface/40">
            <span className="w-6 shrink-0 pt-0.5 text-sm tabular-nums text-muted-foreground">{i + 1}.</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="font-semibold text-primary">{m.name}</p>
                <span className={lead(m.role) ? "rounded-full bg-eit-accent/15 px-2 py-0.5 text-xs font-semibold text-primary" : "text-xs font-medium text-muted-foreground"}>{m.role}</span>
              </div>
              {m.designation && <p className="mt-0.5 text-sm text-primary/75">{m.designation}</p>}
              {m.contact && <p className="mt-0.5 text-xs text-muted-foreground">{m.contact}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
