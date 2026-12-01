import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { getLibrarySection, librarySections } from "@/lib/section-library";

/** A bare page that draws one library section, framed by the CMS's Section Library for its live previews. Never indexed. */
export const metadata: Metadata = { title: "Section preview", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return librarySections.map((s) => ({ key: s.key }));
}

export default async function Page({ params, searchParams }: { params: Promise<{ key: string }>; searchParams: Promise<{ variant?: string }> }) {
  const { key } = await params;
  const { variant } = await searchParams;
  const section = getLibrarySection(key);
  if (!section) notFound();

  return (
    <>
      {/* Chrome-free: the preview shows the section alone, not the site header, footer or floating buttons. */}
      <style>{`body > *:not(main) { display: none !important; } [data-scroll-section] { margin-top: 0 !important; }`}</style>
      {await section.render({ preview: true, variant })}
      <ScrollAnimator />
    </>
  );
}
