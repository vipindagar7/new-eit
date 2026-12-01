import Link from "next/link";

/** Link-based filter chips (no JavaScript needed): each chip is the page with one query value changed. */
export function FilterChips({ label, basePath, param, options, current, keep }: { label: string; basePath: string; param: string; options: string[]; current?: string; keep?: Record<string, string | undefined> }) {
  if (options.length === 0) return null;
  const href = (value?: string) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(keep ?? {})) if (v) q.set(k, v);
    if (value) q.set(param, value);
    const s = q.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
  const chip = "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors";
  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-muted-foreground">{label}</span>
      <Link href={href()} aria-current={!current ? "true" : undefined} className={`${chip} ${!current ? "border-primary bg-primary text-white" : "border-primary/20 text-primary hover:bg-primary/5"}`}>All</Link>
      {options.map((o) => (
        <Link key={o} href={href(o)} aria-current={current === o ? "true" : undefined} className={`${chip} ${current === o ? "border-primary bg-primary text-white" : "border-primary/20 text-primary hover:bg-primary/5"}`}>{o}</Link>
      ))}
    </nav>
  );
}
