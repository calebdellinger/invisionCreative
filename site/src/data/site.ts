/**
 * Site-wide copy and settings. Edit here instead of hunting through pages.
 */
export const SITE = {
  name: "Invision Creative",
  url: "https://invisioncreative.io",
  tagline: "Photo, video & drone for construction",
  description:
    "Construction photography, video and drone. Proof of work for contractors who want to win the next bid.",
  email: "hello@invisioncreative.io",
  /** Leave blank to hide. */
  phone: "",
  /** Service area shown in footer + structured data. */
  region: "Pacific Northwest",
  // Sister agency is hidden for now — uncomment here and in SiteFooter.astro
  // and services/social-media.astro to bring the cross-link back.
  // marketingUrl: "https://invisionmarketing.io/",
  /** Paste full profile URLs; blank entries are hidden. */
  social: {
    instagram: "",
    youtube: "",
    linkedin: "",
    vimeo: "",
  },
  /**
   * Hero headline. Alternates if you want to test:
   *  - "Built to be seen."
   *  - "Every phase, on record."
   *  - "Your work, worth showing."
   */
  heroHeadline: ["Proof", "of work."],
} as const;

/**
 * Large media (anything over Cloudflare's 25 MiB static-asset limit) lives in
 * an R2 bucket served from its own subdomain, not in /public. Files waiting to
 * upload sit in site/r2-media/ — run `npm run media:upload` after adding one.
 * Override the base with PUBLIC_MEDIA_CDN in .env (see .env.example).
 */
export const MEDIA_CDN = (import.meta.env.PUBLIC_MEDIA_CDN || "https://media.invisioncreative.io").replace(/\/$/, "");
export const cdn = (file: string) => `${MEDIA_CDN}/${file.replace(/^\//, "")}`;

export const NAV = [
  { href: "/services/photography", label: "Photo" },
  { href: "/services/videography", label: "Video" },
  // Drone page is hidden for now (see src/pages/services/_drone.astro).
  // { href: "/services/drone", label: "Drone" },
  // Work page is hidden for now (see src/pages/work/_index.astro).
  // { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceSummary = {
  slug: string;
  href: string;
  title: string;
  short: string;
  blurb: string;
  mediaSlot: string;
};

export const SERVICES: ServiceSummary[] = [
  {
    slug: "photography",
    href: "/services/photography",
    title: "Photography",
    short: "Progress, crews, finished work",
    blurb:
      "Bid-ready project photos, crew portraits for recruiting and finished-work sets that make your next proposal an easy yes.",
    mediaSlot: "home.svc.photo",
  },
  {
    slug: "videography",
    href: "/services/videography",
    title: "Video",
    short: "Recruiting films, timelapse, reels",
    blurb:
      "Short films that show scale and craft — recruiting videos, progress timelapses, owner updates and vertical cuts from the same shoot day.",
    mediaSlot: "home.svc.video",
  },
  // Drone service is hidden for now (page: src/pages/services/_drone.astro).
  // Uncomment to bring it back on the home page, /services and the footer.
  // {
  //   slug: "drone",
  //   href: "/services/drone",
  //   title: "Drone",
  //   short: "Aerial photos & flyovers",
  //   blurb:
  //     "Licensed aerial stills and flyover video that show scale, layout and progress — the single most-used image in a bid.",
  //   mediaSlot: "home.svc.drone",
  // },
];

/** What contractors actually use the media for — drives home + services copy. */
export const USE_CASES = [
  { title: "Win bids", body: "Proposals with real photos of real work outperform stock and renderings." },
  { title: "Recruit crews", body: "Show the equipment, the culture and the people. Good operators want to see where they'll work." },
  { title: "Update owners", body: "Weekly visual progress without a site visit — photos, timelapse or a drone flyover." },
  { title: "Document the build", body: "Dated, organized records of every phase for claims, closeout and warranty." },
  { title: "Fill your feed", body: "Vertical cuts and posts from the same shoot — a social add-on to any photo or video package." },
] as const;

export const PROCESS = [
  { step: "01", title: "Site walkthrough", body: "A 20-minute call or visit to understand the project, the phases worth capturing and who the media is for." },
  { step: "02", title: "Shoot day", body: "Photo, video and drone in one visit, scheduled around your crews and your site safety plan." },
  { step: "03", title: "Edit & grade", body: "Consistent, true-to-site colour. Safety yellow stays safety yellow." },
  { step: "04", title: "Delivered to your gallery", body: "Full-resolution downloads in a private, password-protected client gallery, organized by project and phase." },
] as const;
