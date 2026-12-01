import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { AlbumGrid } from "@/components/pages/AlbumGrid";
import { FilterChips } from "@/components/pages/FilterChips";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { getGalleries, groupAlbums } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

const path = "/gallery";

export const generateMetadata = () => getSeoMetadata(path);

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const type = one(q.type);
  const year = one(q.year);
  const albums = (await getGalleries()).filter((a) => a.photos.length > 0 || a.cover);
  const types = [...new Set(albums.map((a) => a.eventType))].sort();
  const years = [...new Set(albums.map((a) => (a.year ? String(a.year) : "")).filter(Boolean))].sort().reverse();
  const shown = albums.filter((a) => (!type || a.eventType === type) && (!year || String(a.year) === year));

  return (
    <>
      <PageHero path={path} eyebrow="Campus Life" title={["Photo", "Gallery"]} description="Albums from events, festivals, visits and everyday life at EIT." tone="sage" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "albums",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                <div className="mb-10 space-y-3">
                  <FilterChips label="Type" basePath={path} param="type" options={types} current={type} keep={{ year }} />
                  <FilterChips label="Year" basePath={path} param="year" options={years} current={year} keep={{ type }} />
                </div>
                {shown.length > 0 ? <AlbumGrid groups={groupAlbums(shown)} /> : <SectionNote title="No albums yet">Photo albums will appear here as they are added.</SectionNote>}
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
