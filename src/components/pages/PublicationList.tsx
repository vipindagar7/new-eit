import Link from "next/link";
import { ExternalLink, FileText } from "lucide-react";
import type { Publication } from "@/types/data/research/publications";
import { cn } from "@/lib/utils";

interface PublicationListProps {
  papers: Publication[];
  /** Path of the page, used for the year filter links. */
  path: string;
  /** Year picked in the address (?year=2024). */
  year?: string;
  /** Extra line shown for a paper, e.g. "Book". Defaults to venue and year. */
  meta?: (paper: Publication) => string;
  className?: string;
}

const safeUrl = (u?: string) => (u && /^https?:\/\//i.test(u) ? u : undefined);

/**
 * Publications as a list, with a year filter (pills that link to ?year=…, so it works without
 * JavaScript and a filtered view can be shared), plus DOI and PDF links when the CMS has them.
 */
export function PublicationList({ papers, path, year, meta, className }: PublicationListProps) {
  const years = [...new Set(papers.map((p) => p.year).filter((y): y is number => typeof y === "number"))].sort((a, b) => b - a);
  const shown = year && /^\d{4}$/.test(year) ? papers.filter((p) => String(p.year) === year) : papers;
  const sorted = [...shown].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

  return (
    <div className={className}>
      {years.length > 1 && (
        <nav aria-label="Filter by year" className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold tracking-[0.12em] text-eit-slate uppercase">Year</span>
          {[undefined, ...years].map((y) => {
            const active = (y === undefined && !year) || String(y) === year;
            return (
              <Link
                key={y ?? "all"}
                href={y ? `${path}?year=${y}` : path}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={cn("rounded-full border px-3.5 py-1 text-sm font-semibold transition-colors", active ? "border-primary bg-primary text-white" : "border-primary/20 text-primary hover:bg-eit-mist")}
              >
                {y ?? "All"}
              </Link>
            );
          })}
        </nav>
      )}
      {sorted.length === 0 ? (
        <p className="text-sm text-muted-foreground">No papers listed for {year}.</p>
      ) : (
        <ul className="divide-y divide-primary/10 border-y border-primary/10">
          {sorted.map((paper) => {
            const link = safeUrl(paper.url);
            return (
              <li key={paper.id} data-anim="row" className="py-5">
                <p className="text-base font-semibold text-primary">{paper.title}</p>
                {paper.authors.length > 0 && <p className="mt-1 text-sm text-muted-foreground">{paper.authors.join(", ")}</p>}
                <p className="mt-1 text-xs text-muted-foreground">{meta ? meta(paper) : [paper.venue, paper.yearLabel ?? paper.year, paper.issn && `ISSN ${paper.issn}`, paper.isbn && `ISBN ${paper.isbn}`].filter(Boolean).join(" · ")}
                  {paper.ugcCare && (
                    <span className={cn("ml-2 inline-block rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold", /^yes$/i.test(paper.ugcCare) ? "bg-eit-accent/15 text-primary" : "bg-eit-surface text-muted-foreground")}>
                      {/^yes$/i.test(paper.ugcCare) ? "UGC CARE" : paper.ugcCare}
                    </span>
                  )}</p>
                {(paper.doi || link || paper.fileUrl) && (
                  <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-primary">
                    {paper.doi && (
                      <a href={`https://doi.org/${encodeURIComponent(paper.doi).replace(/%2F/gi, "/")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                        DOI: {paper.doi}
                        <ExternalLink aria-hidden className="size-3.5" />
                      </a>
                    )}
                    {link && (
                      <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                        Read online
                        <ExternalLink aria-hidden className="size-3.5" />
                      </a>
                    )}
                    {paper.fileUrl && (
                      <a href={paper.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                        <FileText aria-hidden className="size-3.5" />
                        PDF
                      </a>
                    )}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
