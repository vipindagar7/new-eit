"use client";

import { useState } from "react";
import { Film, Play } from "lucide-react";
import type { VideoTestimonial } from "@/types/data/students/testimonials";
import { cn } from "@/lib/utils";

const youtubeId = (v: VideoTestimonial) => v.embed?.split("/embed/")[1]?.split("?")[0] ?? v.url.split("/shorts/")[1]?.split("?")[0];

/**
 * YouTube Shorts as 9:16 cards. Each card first shows the video's thumbnail with a play button; the player
 * loads only when it is clicked (faster page, and nothing loads from YouTube until a visitor asks for it).
 * Instagram reels are link cards, since Instagram does not allow plain embedding.
 */
export function VideoTestimonials({ videos, compact = false }: { videos: VideoTestimonial[]; compact?: boolean }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const yt = videos.filter((v) => v.platform === "youtube" && youtubeId(v));
  const ig = videos.filter((v) => v.platform === "instagram");
  return (
    <div>
      <ul className={cn(compact ? "flex gap-3 overflow-x-auto pb-2" : "grid grid-cols-2 gap-4 md:grid-cols-4")}>
        {yt.map((v, i) => {
          const id = youtubeId(v)!;
          return (
            <li key={v.id} className={cn("overflow-hidden rounded-2xl border border-primary/10 bg-primary", compact && "w-40 shrink-0 sm:w-44")}>
              <div className="relative aspect-[9/16]">
                {playing === v.id ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
                    title={`EIT video testimonial ${i + 1}`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 size-full"
                  />
                ) : (
                  <button type="button" onClick={() => setPlaying(v.id)} className="group absolute inset-0 size-full" aria-label={`Play video testimonial ${i + 1}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, sized by the card */}
                    <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} className="absolute inset-0 size-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#17324d] shadow-lg transition-transform group-hover:scale-110">
                      <Play aria-hidden className="ml-0.5 size-6 fill-current" />
                    </span>
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {ig.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-3">
          {ig.map((v, i) => (
            <li key={v.id}>
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5">
                <Film aria-hidden className="size-4" />
                Watch Instagram reel {i + 1}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
