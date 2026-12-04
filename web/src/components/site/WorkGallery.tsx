import Image from "next/image";
import type { SmugMugMedia } from "@/lib/smugmug";

/** Server-rendered masonry of SmugMug photos and videos. */
export function WorkGallery({ media }: { media: SmugMugMedia[] }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {media.map((item, i) => (
        <figure key={item.id} className="mb-4 break-inside-avoid overflow-hidden border border-line bg-ink-raised">
          {item.kind === "video" && item.videoUrl ? (
            <video
              controls
              playsInline
              preload="none"
              poster={item.imageUrl}
              className="block w-full"
              style={{ aspectRatio: item.width && item.height ? `${item.width} / ${item.height}` : "16 / 9" }}
            >
              <source src={item.videoUrl} type="video/mp4" />
            </video>
          ) : item.imageUrl || item.thumbnailUrl ? (
            <Image
              src={(item.imageUrl || item.thumbnailUrl)!}
              alt={item.alt || item.title || "Project photo"}
              width={item.width || 1600}
              height={item.height || 1067}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="block h-auto w-full"
              priority={i < 3}
            />
          ) : null}
          {item.caption && <figcaption className="px-4 py-3 text-xs text-muted">{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
