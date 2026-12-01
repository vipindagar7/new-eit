"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/types";

const FIRST = 12;

/** Alumni spotlight posters as a grid: the first twelve, then "Show all" for the rest. */
export function AlumniSpotlight({ images }: { images: ImageAsset[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? images : images.slice(0, FIRST);
  return (
    <>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((image) => (
          <li key={image.src} className="overflow-hidden rounded-2xl border border-primary/10 bg-card shadow-[0_18px_40px_-30px_rgba(23,50,77,0.6)]">
            <a href={image.src} target="_blank" rel="noopener noreferrer" className="block">
              <Image src={image.src} alt={image.alt} width={720} height={900} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw" className="h-auto w-full" />
            </a>
          </li>
        ))}
      </ul>
      {images.length > FIRST && (
        <button type="button" onClick={() => setAll((v) => !v)} className="mt-6 rounded-full border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5">
          {all ? "Show fewer" : `Show all (${images.length})`}
        </button>
      )}
    </>
  );
}
