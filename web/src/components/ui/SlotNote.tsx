import { GRADES, MEDIA } from "@/data/media";

/** Small note shown over full-bleed backgrounds while their media slot is empty. */
export function SlotNote({ slot, className = "" }: { slot: string; className?: string }) {
  const media = MEDIA[slot];
  if (!media || media.src) return null;
  const grade = GRADES[media.grade];
  return (
    <div className={`max-w-xs border border-line bg-ink/80 p-3 text-xs text-muted backdrop-blur ${className}`}>
      <p className="label mb-1 text-brand-bright">
        {media.type === "video" ? "▶ Video" : "Photo"} slot · {slot}
      </p>
      {media.shot}
      <span className="mt-2 flex items-center gap-2">
        <span className="flex">
          {grade.swatches.map((hex) => (
            <span key={hex} className="h-2.5 w-2.5" style={{ background: hex }} />
          ))}
        </span>
        <span className="label text-[10px] text-subtle">{grade.name}</span>
      </span>
    </div>
  );
}
