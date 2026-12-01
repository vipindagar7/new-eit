"use client";

import { useSyncExternalStore } from "react";

const tick = (onChange: () => void) => {
  const t = setInterval(onChange, 1000);
  return () => clearInterval(t);
};

/** Counts down to the start of a day (India time). After it starts it says the event is on. */
export function Countdown({ date, endDate }: { date: string; endDate?: string }) {
  const start = Date.parse(`${date}T00:00:00+05:30`);
  const end = Date.parse(`${endDate ?? date}T23:59:59+05:30`);
  // The clock only exists in the browser; the server renders an empty placeholder of the same height.
  const now = useSyncExternalStore(tick, () => Math.floor(Date.now() / 1000) * 1000, () => null);

  if (now === null) return <div className="h-16" aria-hidden />;
  if (now > end) return <p className="text-lg font-semibold">This event has ended.</p>;
  if (now >= start) return <p className="text-lg font-semibold">Happening now</p>;

  const left = start - now;
  const parts = [
    { label: "days", value: Math.floor(left / 86_400_000) },
    { label: "hours", value: Math.floor((left / 3_600_000) % 24) },
    { label: "minutes", value: Math.floor((left / 60_000) % 60) },
    { label: "seconds", value: Math.floor((left / 1000) % 60) },
  ];
  return (
    <div role="timer" aria-live="off" aria-label={`${parts[0].value} days ${parts[1].value} hours to go`} className="flex gap-3 sm:gap-5">
      {parts.map((p) => (
        <div key={p.label} className="min-w-16 rounded-xl bg-white/10 px-3 py-2 text-center">
          <p className="text-3xl font-extrabold tabular-nums">{String(p.value).padStart(2, "0")}</p>
          <p className="text-xs tracking-wide uppercase text-white/70">{p.label}</p>
        </div>
      ))}
    </div>
  );
}
