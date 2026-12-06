import type { Metadata } from "next";
import { Lens } from "@/components/ui/Lens";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { getGalleries, toResolved } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getGalleries()).map((a) => ({ id: a.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const album = (await getGalleries()).find((a) => a.id === id);
  if (!album) return {};
  const path = `/gallery/${id}`;
  return getSeoMetadata(path, {
    title: album.title.length > 45 ? `${album.title.slice(0, 42)}...` : album.title,
    description: album.description ?? `Photos: ${album.title} at EIT Faridabad.`,
    alternates: { canonical: path },
    openGraph: album.cover ? { images: [{ url: album.cover.src }] } : undefined,
  });
}

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const album = (await getGalleries()).find((a) => a.id === id);
  if (!album) notFound();
  const path = `/gallery/${id}`;

  return (
    <>
      <PageHero path={path} eyebrow={[album.eventType, album.year].filter(Boolean).join(" · ")} title={[album.title]} description={album.description} secondaryAction={{ label: "All albums", href: "/gallery" }} tone="sage" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "photos",
            node: (
              <PageSection name="default">
                {album.photos.length > 0 ? (
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {album.photos.map((p, i) => (
                      <li key={i} data-anim="card" className="relative aspect-[4/3] overflow-hidden rounded-xl [container-type:inline-size]">
                        <Lens className="absolute inset-0"><SmartImage image={toResolved(p)} accent="#CFE7EC" sizes="(min-width: 1024px) 24vw, 45vw" /></Lens>
                        {p.caption && <p className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-primary/80 to-transparent p-3 text-xs font-medium text-white">{p.caption}</p>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-base text-muted-foreground">Photos for this album are being added. <Link href="/gallery" className="font-semibold text-primary underline">Back to the gallery</Link>.</p>
                )}
              </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
