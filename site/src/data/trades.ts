/**
 * Portfolio collections, each backed by a SmugMug album.
 * To add a trade (or a whole new industry later), add an entry here and a
 * matching `work.cover.<slug>` slot in data/media.ts — the routes build themselves.
 */
export type Trade = {
  slug: string;
  label: string;
  albumKey: string;
  summary: string;
  /** Optional 360° panorama (same-origin path) shown above the gallery. */
  panorama?: string;
};

export const TRADES: Trade[] = [
  {
    slug: "dirt-work",
    label: "Dirt Work",
    albumKey: "wXM9Qk",
    summary: "Excavation, grading and site prep — scale, machines and the people running them.",
  },
  {
    slug: "concrete",
    label: "Concrete",
    albumKey: "ZC5R5b",
    summary: "Forms, pours and finishing, including a 360° aerial of the pour.",
    panorama: "/api/panorama/concrete",
  },
  {
    slug: "demo",
    label: "Demolition",
    albumKey: "nrqZSv",
    summary: "Controlled demolition and clearing, captured safely from the ground and the air.",
  },
  {
    slug: "roofing",
    label: "Roofing",
    albumKey: "5zNXzG",
    summary: "Crews, materials and finished roofs — from the ridge line and from above.",
  },
];

/**
 * Hand-picked best-of construction gallery on SmugMug ("Construction Portfolio", public).
 * Photos are collected (not copied) from the job albums, so edit the selection in SmugMug
 * and the site picks it up within the revalidate window.
 */
export const PORTFOLIO_ALBUM_KEY = "4cR7fR";

export function getTrade(slug: string) {
  return TRADES.find((t) => t.slug === slug);
}
