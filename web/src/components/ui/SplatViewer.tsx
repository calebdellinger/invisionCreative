"use client";

import { useState } from "react";

const DEFAULT_SRC =
  "/viewer/index.html?content=/gaussian-splatting-files/gs_Excavator_2.compressed.ply&settings=/gaussian-splatting-files/settings-0ece2333.json";

/**
 * Click-to-load Gaussian splat viewer. The 25MB scan only downloads when the
 * visitor asks for it, so it never slows the page down.
 */
export function SplatViewer({
  src = DEFAULT_SRC,
  title = "Interactive 3D scan of an excavator",
  className = "",
}: {
  src?: string;
  title?: string;
  className?: string;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className={`survey relative w-full overflow-hidden border border-line bg-ink-raised ${className}`} style={{ aspectRatio: "16 / 9" }}>
      {active ? (
        <iframe src={src} title={title} className="absolute inset-0 h-full w-full" allow="fullscreen; xr-spatial-tracking" />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="slot-hatch group absolute inset-0 flex flex-col items-center justify-center gap-4 text-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-brand bg-brand/15 text-brand-bright transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
              <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold uppercase text-bone">Load the live 3D scan</span>
          <span className="label text-subtle">Drag to orbit · Scroll to zoom · ~25 MB</span>
        </button>
      )}
    </div>
  );
}
