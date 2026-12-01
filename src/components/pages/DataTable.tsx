import { RichHtml } from "@/components/ui/RichHtml";

export interface DataTableProps {
  title?: string;
  captionHtml?: string;
  columns: string[];
  rows: string[][];
}

/**
 * A real HTML table for fees, calendars, rules and schedules. Wide tables scroll sideways inside
 * their own box on phones instead of breaking the page; headings are marked up as column headers
 * so screen readers announce them with each cell.
 */
export function DataTable({ title, captionHtml, columns, rows }: DataTableProps) {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-primary/15 bg-card shadow-sm" tabIndex={0} role="region" aria-label={title ? `${title} table` : "Table"}>
        <table className="w-full min-w-max border-collapse text-left text-sm sm:text-base">
          {title && <caption className="bg-primary px-4 py-3 text-left text-base font-semibold text-white sm:text-lg">{title}</caption>}
          <thead>
            <tr className="bg-eit-surface text-primary">
              {columns.map((c, i) => (
                <th key={i} scope="col" className="border-b border-primary/15 px-4 py-3 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-b border-primary/10 last:border-0 odd:bg-card even:bg-eit-surface/40">
                {r.map((cell, ci) => (
                  <td key={ci} className="px-4 py-3 align-top text-primary/90">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {captionHtml && <RichHtml html={captionHtml} className="mt-4 text-sm text-primary/80" />}
    </div>
  );
}
