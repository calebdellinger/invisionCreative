import Image from "next/image";
import { GRADES, MEDIA } from "@/data/media";

type MediaFrameProps = {
  slot: string;
  className?: string;
  /** Fill the parent instead of using the slot's aspect ratio. */
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Hide the placeholder notes (e.g. tiny thumbnails). */
  compact?: boolean;
  /** Placeholder shows only the grid — for backgrounds that render their own note. */
  bare?: boolean;
};

/**
 * Renders a photo or video from the media manifest, or — while `src` is
 * empty — a labelled placeholder showing what to shoot and how to grade it.
 */
export function MediaFrame({
  slot,
  className = "",
  fill = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  compact = false,
  bare = false,
}: MediaFrameProps) {
  const media = MEDIA[slot];
  if (!media) {
    throw new Error(`MediaFrame: unknown slot "${slot}" — add it to src/data/media.ts`);
  }

  const shape = fill ? "absolute inset-0 h-full w-full" : "relative w-full";
  const style = fill ? undefined : { aspectRatio: media.aspect };

  if (media.src && media.type === "video") {
    return (
      <div className={`${shape} overflow-hidden bg-ink-raised ${className}`} style={style}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={media.alt}
        />
      </div>
    );
  }

  if (media.src) {
    return (
      <div className={`${shape} overflow-hidden bg-ink-raised ${className}`} style={style}>
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  const grade = GRADES[media.grade];
  return (
    <div
      className={`${shape} survey slot-hatch overflow-hidden ${className}`}
      style={style}
      role="img"
      aria-label={`Placeholder: ${media.alt}`}
    >
      {!bare && <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />}
      {!bare && (
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span
          className={`label rounded-sm px-1.5 py-0.5 text-[10px] ${
            media.type === "video" ? "bg-brand text-white" : "bg-bone text-ink"
          }`}
        >
          {media.type === "video" ? "▶ Video" : "Photo"}
        </span>
        <span className="label text-[10px] text-subtle">{media.aspect.replace(/\s/g, "")}</span>
      </div>
      )}
      {!compact && !bare && (
        <div className="absolute inset-x-4 bottom-4 space-y-2">
          <p className="max-w-md text-[13px] leading-snug text-bone/90">{media.shot}</p>
          <div className="flex items-center gap-2">
            <span className="flex">
              {grade.swatches.map((hex) => (
                <span
                  key={hex}
                  className="h-3 w-3 border border-black/40 first:rounded-l-sm last:rounded-r-sm"
                  style={{ background: hex }}
                  title={hex}
                />
              ))}
            </span>
            <span className="label text-[10px] text-subtle">
              {grade.name} · {slot}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
