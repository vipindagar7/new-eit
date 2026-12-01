import Link from "next/link";
import { SmartImage } from "@/components/home/SmartImage";
import { toResolved, type GalleryAlbum } from "@/lib/events";

const ACCENTS = ["#CFE7EC", "#E6D9F2", "#F6E0C8", "#D9EBDD", "#F4D4D4"];

/** Photo albums grouped by event type, newest year first inside each group. Each album links to its own page. */
export function AlbumGrid({ groups, limitPerGroup }: { groups: { type: string; albums: GalleryAlbum[] }[]; limitPerGroup?: number }) {
  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <div key={group.type}>
          <h3 className="mb-4 text-lg font-bold text-primary">{group.type}</h3>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {(limitPerGroup ? group.albums.slice(0, limitPerGroup) : group.albums).map((album, index) => (
              <li key={album.id} data-anim="card">
                <Link href={`/gallery/${album.id}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl [container-type:inline-size]">
                    <SmartImage image={toResolved(album.cover)} accent={ACCENTS[index % ACCENTS.length]} sizes="(min-width: 1024px) 24vw, 45vw" imageClassName="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-primary group-hover:underline">{album.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {[album.year, album.photos.length ? `${album.photos.length} photo${album.photos.length > 1 ? "s" : ""}` : null].filter(Boolean).join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
