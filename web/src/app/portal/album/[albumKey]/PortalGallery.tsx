"use client";

import { useState } from "react";
import type { SmugMugMedia } from "@/lib/smugmug";
import { AnimatePresence, motion } from "framer-motion";

type PortalGalleryProps = {
  media: SmugMugMedia[];
  albumName: string;
};

export function PortalGallery({ media, albumName }: PortalGalleryProps) {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [search, setSearch] = useState("");
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);

  // Filter and search logic
  const filteredMedia = media.filter((item) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "photos" && item.kind === "photo") ||
      (filter === "videos" && item.kind === "video");

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.caption.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const activeMedia = activeMediaIndex !== null ? filteredMedia[activeMediaIndex] : null;

  function handlePrev() {
    if (activeMediaIndex === null) return;
    setActiveMediaIndex((prev) => (prev! > 0 ? prev! - 1 : filteredMedia.length - 1));
  }

  function handleNext() {
    if (activeMediaIndex === null) return;
    setActiveMediaIndex((prev) => (prev! < filteredMedia.length - 1 ? prev! + 1 : 0));
  }

  function getDownloadUrl(item: SmugMugMedia) {
    const directUrl = item.videoUrl || item.originalUrl || item.imageUrl || "";
    if (!directUrl) return "#";
    
    // Create a safe, clean filename: e.g. "my-photo-key.jpg"
    const extension = item.kind === "video" ? "mp4" : "jpg";
    const cleanTitle = (item.title || "asset")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    
    const filename = `${cleanTitle}-${item.id.slice(0, 6)}.${extension}`;
    return `/api/portal/download?url=${encodeURIComponent(directUrl)}&filename=${encodeURIComponent(filename)}`;
  }

  return (
    <div className="space-y-12">
      {/* Search & Filters Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-line">
        {/* Navigation Filters */}
        <div className="flex items-center gap-2">
          {(["all", "photos", "videos"] as const).map((type) => (
            <button
              key={type}
              onClick={() => {
                setFilter(type);
                setActiveMediaIndex(null);
              }}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filter === type
                  ? "bg-brand text-white shadow-sm"
                  : "bg-ink text-muted hover:bg-ink-high hover:text-bone"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Search assets..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveMediaIndex(null);
            }}
            className="w-full rounded-full border border-line bg-ink-high pl-10 pr-4 py-2 text-xs text-bone placeholder-subtle outline-none transition-all focus:border-[var(--brand-creative)] focus:bg-ink-high focus:ring-2 focus:ring-[var(--brand-creative)]/10"
          />
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-subtle"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Media Count Status */}
      <div className="text-right text-[10px] font-bold uppercase tracking-widest text-subtle">
        Showing {filteredMedia.length} of {media.length} items
      </div>

      {/* Grid Section */}
      {filteredMedia.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line py-24 text-center max-w-md mx-auto">
          <p className="text-xs text-subtle font-bold uppercase tracking-wider">No matching assets</p>
          <p className="text-[11px] text-subtle mt-2">Adjust your filters or search query to locate your files.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMedia.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              onClick={() => setActiveMediaIndex(index)}
              className="group relative aspect-square rounded-xl overflow-hidden border border-line bg-ink cursor-pointer shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image/Thumbnail render */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.thumbnailUrl || item.imageUrl || ""}
                alt={item.title || "Asset thumbnail"}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103 pointer-events-none"
              />

              {/* Video Badge */}
              {item.kind === "video" && (
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md rounded-full p-2 text-white z-10">
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              )}

              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white z-10">
                {/* Overlay Header: View Option */}
                <div className="flex justify-end">
                  <span className="text-[8px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full hover:bg-white/30 transition-colors">
                    Click to view
                  </span>
                </div>

                {/* Overlay Footer: Title and Download button */}
                <div className="space-y-3">
                  {(item.title || item.caption) && (
                    <div className="truncate">
                      {item.title && (
                        <p className="text-xs font-bold uppercase tracking-wider truncate">
                          {item.title}
                        </p>
                      )}
                      {item.caption && (
                        <p className="text-[9px] text-subtle truncate mt-0.5">{item.caption}</p>
                      )}
                    </div>
                  )}

                  <a
                    href={getDownloadUrl(item)}
                    download
                    onClick={(e) => e.stopPropagation()} // Stop triggering zoom modal on download click
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--brand-creative)] py-2 text-[10px] font-bold text-white uppercase tracking-wider hover:bg-[var(--brand-creative)]/90 transition-all active:scale-[0.98] shadow-sm cursor-pointer"
                  >
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox / Slide Modal */}
      <AnimatePresence>
        {activeMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
            onClick={() => setActiveMediaIndex(null)}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between text-white z-30">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--brand-creative)]">
                  {albumName}
                </span>
                {activeMedia.title && (
                  <h4 className="font-serif text-sm sm:text-base tracking-wide uppercase mt-0.5">
                    {activeMedia.title}
                  </h4>
                )}
              </div>

              <div className="flex items-center gap-6">
                <a
                  href={getDownloadUrl(activeMedia)}
                  download
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 px-4 sm:px-5 py-2 text-[10px] font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download File
                </a>
                <button
                  onClick={() => setActiveMediaIndex(null)}
                  className="rounded-full bg-white/10 hover:bg-white/20 border border-white/10 p-2 transition-colors cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <svg className="h-4.5 w-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Media Content (Center) */}
            <div className="relative flex-1 flex items-center justify-center py-8 z-20" onClick={(e) => e.stopPropagation()}>
              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-0 sm:left-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 p-3 text-white transition-colors cursor-pointer z-30"
                aria-label="Previous image"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Media viewer */}
              <div className="max-h-full max-w-[90%] md:max-w-[80%] flex flex-col justify-center items-center">
                {activeMedia.kind === "video" ? (
                  <video
                    src={activeMedia.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[70vh] sm:max-h-[75vh] w-auto rounded-lg shadow-2xl object-contain bg-black"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeMedia.imageUrl || activeMedia.originalUrl || activeMedia.thumbnailUrl || ""}
                    alt={activeMedia.title || "Gallery asset"}
                    className="max-h-[70vh] sm:max-h-[75vh] w-auto rounded-lg shadow-2xl object-contain"
                  />
                )}
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-0 sm:right-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 p-3 text-white transition-colors cursor-pointer z-30"
                aria-label="Next image"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Modal Footer (Caption details) */}
            <div className="text-center text-white pb-2 z-20 max-w-xl mx-auto space-y-1" onClick={(e) => e.stopPropagation()}>
              {activeMedia.caption && (
                <p className="text-xs text-subtle leading-relaxed font-medium">
                  {activeMedia.caption}
                </p>
              )}
              <div className="text-[10px] font-bold text-subtle">
                Item {activeMediaIndex! + 1} of {filteredMedia.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
