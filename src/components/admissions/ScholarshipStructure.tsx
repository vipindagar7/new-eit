import { scholarshipStructure } from "@/data/admissions/scholarship-structure";
import { cn } from "@/lib/utils";

/** Size of the % pill grows with the scholarship, so the big ones stand out at a glance. */
function Pill({ value }: { value: string }) {
  const n = parseInt(value, 10) || 0;
  return (
    <span
      className={cn(
        "inline-flex min-w-16 justify-center rounded-full px-3 py-1 text-sm font-extrabold tabular-nums",
        n >= 100 ? "bg-primary text-white" : n >= 50 ? "bg-eit-accent text-primary" : n >= 25 ? "bg-eit-accent/30 text-primary" : "bg-eit-surface text-primary",
      )}
    >
      {value}
    </span>
  );
}

/** Echelon Scholarship Structure: intro, three highlight figures and one table per group (category / criteria / %). */
export function ScholarshipStructure() {
  const s = scholarshipStructure;
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">{s.title}</h2>
        {s.intro.map((p, i) => (
          <p key={i} className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground">
            {p}
          </p>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-3">
        {s.highlights.map((h) => (
          <li key={h.label} className="rounded-2xl bg-primary p-5 text-white">
            <span className="block text-3xl font-extrabold tracking-tight text-eit-accent">{h.value}</span>
            <span className="mt-1 block text-sm text-white/80">{h.label}</span>
          </li>
        ))}
      </ul>

      {s.groups.map((g) => (
        <section key={g.id} aria-labelledby={`sch-${g.id}`}>
          <h3 id={`sch-${g.id}`} className="text-xl font-bold tracking-tight text-primary">
            {g.title}
          </h3>
          <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-primary/10">
            <table className="w-full min-w-[34rem] border-collapse bg-card text-sm">
              <thead>
                <tr className="bg-primary text-left text-white">
                  <th scope="col" className="w-[28%] px-4 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Eligibility criteria</th>
                  <th scope="col" className="w-[24%] px-4 py-3 text-center font-semibold">{s.basis}</th>
                </tr>
              </thead>
              {g.categories.map((c, ci) => (
                <tbody key={c.category} className={cn("border-t border-primary/10", ci % 2 === 1 && "bg-eit-surface/60")}>
                  {c.rows.map((r, ri) => (
                    <tr key={r.criteria} className={cn(ri > 0 && "border-t border-primary/5")}>
                      {ri === 0 && (
                        <th scope="rowgroup" rowSpan={c.rows.length} className="border-r border-primary/10 px-4 py-3 text-left align-middle font-bold text-primary">
                          {c.category}
                        </th>
                      )}
                      <td className="px-4 py-3 text-foreground">{r.criteria}</td>
                      <td className="px-4 py-3 text-center">
                        <Pill value={r.scholarship} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
