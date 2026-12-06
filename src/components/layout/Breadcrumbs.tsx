import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { centres } from "@/lib/data/centres/centres";
import { getRoute } from "@/lib/data/site/routes";
import { trainings } from "@/lib/data/training/training";

/** A readable label for a page that has no registered route (a lab, a training), from its own data. */
function fallbackLabel(segments: string[], index: number): string {
  const segment = segments[index];
  if (index === 1 && segments[0] === "centres") return centres.find((c) => c.slug === segment)?.name ?? segment;
  if (index === 1 && segments[0] === "training") return trainings.find((t) => t.slug === segment)?.title ?? segment;
  return segment;
}

/** Builds the trail from the route registry, so labels always match the navigation. */
export function Breadcrumbs({ path }: { path: string }) {
  if (path === "/") return null;

  const segments = path.split("/").filter(Boolean);
  const trail = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    return { href, label: getRoute(href)?.title ?? fallbackLabel(segments, index) };
  });

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
        <li>
          <Link href="/" className="underline-offset-4 hover:text-foreground hover:underline">
            Home
          </Link>
        </li>
        {trail.map((item, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              <ChevronRight aria-hidden className="size-3.5 shrink-0" />
              {isLast ? (
                <span aria-current="page" className="font-semibold text-foreground">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="underline-offset-4 hover:text-foreground hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
