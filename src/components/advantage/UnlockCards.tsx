"use client";

import { useState } from "react";
import { Lock, Unlock } from "lucide-react";
import { cn } from "@/lib/utils";

interface UnlockItem {
  id: string;
  teaser: string;
  name: string;
  reveal: string;
  worth: string;
}

/** Cards that start as a question and flip to reveal what EIT gives. Click (or tap) to unlock; "Unlock all" opens every card. */
export function UnlockCards({ items }: { items: UnlockItem[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const all = open.size === items.length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-muted-foreground">
          {open.size} of {items.length} unlocked
        </p>
        <button
          type="button"
          onClick={() => setOpen(all ? new Set() : new Set(items.map((i) => i.id)))}
          className="rounded-full border border-primary/20 bg-card px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          {all ? "Lock them again" : "Unlock all"}
        </button>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const isOpen = open.has(item.id);
          return (
            <li key={item.id} className="[perspective:1200px]">
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-pressed={isOpen}
                aria-label={isOpen ? `${item.name}: ${item.reveal}` : `${item.teaser} Tap to unlock`}
                className="group relative block h-64 w-full text-left focus-visible:outline-none"
              >
                <span
                  className={cn(
                    "absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none",
                    isOpen && "[transform:rotateY(180deg)]",
                  )}
                >
                  {/* Front: the question */}
                  <span className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-primary p-6 text-white [backface-visibility:hidden] group-focus-visible:ring-4 group-focus-visible:ring-eit-accent">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/logo/echelon-ball.png" alt="" aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 w-40 opacity-10 transition-transform duration-700 group-hover:rotate-45" />
                    <Lock aria-hidden className="size-6 text-eit-accent" />
                    <span className="relative text-xl leading-snug font-bold">{item.teaser}</span>
                    <span className="relative text-xs font-bold tracking-[0.16em] text-white/70 uppercase">Tap to unlock</span>
                  </span>
                  {/* Back: the answer */}
                  <span className="absolute inset-0 flex flex-col justify-between rounded-[1.75rem] border border-primary/10 bg-card p-6 text-primary shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="flex items-center justify-between gap-2">
                      <Unlock aria-hidden className="size-5 text-primary/60" />
                      <span className="rounded-full bg-eit-accent px-3 py-1 text-[0.7rem] font-bold">Free with EIT</span>
                    </span>
                    <span>
                      <span className="block text-lg font-extrabold tracking-tight">{item.name}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{item.reveal}</span>
                    </span>
                    <span className="text-xs font-semibold text-primary/70">
                      Value · {item.worth}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
