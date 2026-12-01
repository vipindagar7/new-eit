"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface LabNavItem {
  id: string;
  label: string;
}

/** Sticky pill navigation for a lab page: jumps to a section and highlights the one being read. */
export function LabNav({ items, accent }: { items: LabNavItem[]; accent: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-(--nav-h) z-40 border-b border-primary/10 bg-card/85 backdrop-blur-xl">
      <nav aria-label="On this page" className="mx-auto flex w-full max-w-[1320px] gap-1.5 overflow-x-auto px-5 py-2.5 sm:px-8 lg:px-10 [scrollbar-width:none]">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={on ? "true" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors",
                on ? "light-ctx text-primary" : "text-primary/70 hover:bg-primary/5 hover:text-primary",
              )}
              style={on ? { backgroundColor: accent } : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
