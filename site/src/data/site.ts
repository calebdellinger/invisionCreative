/**
 * Site-wide copy and settings. Edit here instead of hunting through pages.
 */
export const SITE = {
  name: "Invision Creative",
  url: "https://invisioncreative.io",
  tagline: "Photo, video & 3D for construction",
  description:
    "Construction photography, video, drone and 3D scanning — plus the AI that puts your jobsite media to work. Proof of work for contractors who want to win the next bid.",
  email: "hello@invisioncreative.io",
  /** Leave blank to hide. */
  phone: "",
  /** Service area shown in footer + structured data. */
  region: "Pacific Northwest",
  marketingUrl: "https://invisionmarketing.io/",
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

export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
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
  {
    slug: "3d-scanning",
    href: "/services/3d-scanning",
    title: "Drone & 3D Scanning",
    short: "Splats, orthomosaics, volumes",
    blurb:
      "Interactive 3D walkthroughs, aerial orthomosaics and stockpile volumes — so owners, PMs and estimators can see the site without driving to it.",
    mediaSlot: "home.svc.3d",
  },
  {
    slug: "ai-integrations",
    href: "/services/ai-integrations",
    title: "AI Integrations",
    short: "Put your site media to work",
    blurb:
      "Practical automation built on your own photos and scans: searchable project archives, auto-drafted daily logs and progress reports.",
    mediaSlot: "home.svc.ai",
  },
];

/** What contractors actually use the media for — drives home + services copy. */
export const USE_CASES = [
  { title: "Win bids", body: "Proposals with real photos of real work outperform stock and renderings." },
  { title: "Recruit crews", body: "Show the equipment, the culture and the people. Good operators want to see where they'll work." },
  { title: "Update owners", body: "Weekly visual progress without a site visit — photos, timelapse or a 3D walkthrough." },
  { title: "Document the build", body: "Dated, organized records of every phase for claims, closeout and warranty." },
  { title: "Fill your feed", body: "Vertical cuts and posts from the same shoot — as an add-on to a photo or video package." },
] as const;

export const PROCESS = [
  { step: "01", title: "Site walkthrough", body: "A 20-minute call or visit to understand the project, the phases worth capturing and who the media is for." },
  { step: "02", title: "Shoot day", body: "Photo, video and drone in one visit, scheduled around your crews and your site safety plan." },
  { step: "03", title: "Edit & grade", body: "Consistent, true-to-site colour. Safety yellow stays safety yellow." },
  { step: "04", title: "Delivered to your gallery", body: "Full-resolution downloads in a private, password-protected client gallery, organized by project and phase." },
] as const;
