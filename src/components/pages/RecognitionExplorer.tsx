"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RecognitionAward {
  name: string;
  programme: string | null;
  semester: number | null;
  reason: string | null;
  remark?: string;
}

export interface RecognitionCategory {
  id: string;
  title: string;
  awards: RecognitionAward[];
}

/** Award list with a tab per category, a name search and a programme filter. */
export function RecognitionExplorer({ categories }: { categories: RecognitionCategory[] }) {
  const [tab, setTab] = useState(categories[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [programme, setProgramme] = useState("all");

  const current = categories.find((c) => c.id === tab) ?? categories[0];
  const programmes = useMemo(
    () => [...new Set(current.awards.map((a) => a.programme).filter((p): p is string => Boolean(p)))].sort(),
    [current],
  );
  const shown = current.awards.filter(
    (a) => (programme === "all" || a.programme === programme) && (!query.trim() || a.name.toLowerCase().includes(query.trim().toLowerCase())),
  );

  return (
    <div>
      <div role="tablist" aria-label="Award categories" className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = c.id === current.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTab(c.id);
                setProgramme("all");
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                active ? "border-primary bg-primary text-white" : "border-primary/15 bg-card text-primary hover:bg-eit-surface",
              )}
            >
              {c.title} <span className={cn("ml-1 text-xs", active ? "text-white/70" : "text-primary/50")}>{c.awards.length}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative block w-full sm:w-72">
          <span className="sr-only">Search by name</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-primary/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name"
            className="h-11 w-full rounded-full border border-primary/15 bg-card pr-4 pl-11 text-sm text-primary outline-none placeholder:text-primary/45 focus:border-primary/50"
          />
        </label>
        <label className="block w-full sm:w-72">
          <span className="sr-only">Programme</span>
          <select
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className="h-11 w-full rounded-full border border-primary/15 bg-card px-4 text-sm text-primary outline-none focus:border-primary/50"
          >
            <option value="all">All programmes</option>
            {programmes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
        Showing {shown.length} of {current.awards.length}
      </p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-primary/10 bg-card">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-eit-surface text-primary">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">#</th>
              <th scope="col" className="px-4 py-3 font-semibold">Name</th>
              <th scope="col" className="px-4 py-3 font-semibold">Programme</th>
              <th scope="col" className="px-4 py-3 font-semibold">Sem</th>
              <th scope="col" className="px-4 py-3 font-semibold">For</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((a, i) => (
              <tr key={`${a.name}-${i}`} className="border-t border-primary/10">
                <td className="px-4 py-2.5 tabular-nums text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-2.5 font-semibold text-primary">{a.name}</td>
                <td className="px-4 py-2.5">{a.programme ?? "—"}</td>
                <td className="px-4 py-2.5 tabular-nums">{a.semester ?? "—"}</td>
                <td className="px-4 py-2.5">
                  {a.reason ?? "—"}
                  {a.remark && <span className="ml-2 rounded-full bg-eit-butter px-2 py-0.5 text-xs font-bold text-primary">{a.remark}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
