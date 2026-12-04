/**
 * MEDIA MANIFEST — every photo/video spot on the public site.
 *
 * To fill a slot: set `src` (and `poster` for video). Local files go in
 * /public/media/… (e.g. src: "/media/home-hero.mp4"); SmugMug URLs also work.
 * Until `src` is set, the slot renders a labelled placeholder showing the
 * shot to find and the colour grade to match.
 *
 * Video tips: H.264 MP4 (not .mov), 1920px wide, 10–20s, no audio track,
 * under ~8MB for loops. Always add a `poster` still.
 */

export type GradeId = "warm-daylight" | "blue-hour" | "editorial-mono" | "neutral-screen";

export const GRADES: Record<GradeId, { name: string; notes: string; swatches: string[] }> = {
  "warm-daylight": {
    name: "Warm Daylight",
    notes: "Warm cream highlights, earthy mids, neutral-cool shadows. Slightly lifted blacks, −10–15% saturation, safety yellow kept true.",
    swatches: ["#E9DCC6", "#8A7A63", "#1B1E1F", "#F2B705"],
  },
  "blue-hour": {
    name: "Blue Hour",
    notes: "Cool shadows, warm work lights and practicals, deeper contrast. Sky still holding colour.",
    swatches: ["#F0C987", "#4A5866", "#16202A", "#0B0F14"],
  },
  "editorial-mono": {
    name: "Editorial Mono",
    notes: "B&W with soft rolled-off highlights and rich (not crushed) blacks. Use sparingly — About page only.",
    swatches: ["#EDEDED", "#8C8C8C", "#2A2A2A", "#111111"],
  },
  "neutral-screen": {
    name: "Neutral (screen capture)",
    notes: "Real software output — no grade. Dark UI preferred so it sits on the page.",
    swatches: ["#F2EFE9", "#50A12A", "#1C1B19", "#0B0B0A"],
  },
};

export type MediaSlot = {
  type: "photo" | "video";
  /** CSS aspect-ratio, e.g. "16 / 9" */
  aspect: string;
  /** What to shoot / pick */
  shot: string;
  grade: GradeId;
  alt: string;
  src?: string;
  /** Optional responsive sizes for photos: "url 1600w, url 2560w" (SmugMug's ready-made sizes). */
  srcset?: string;
  /** Videos only: lighter file served to phones (screens up to 767px wide). */
  srcMobile?: string;
  poster?: string;
};

export const MEDIA: Record<string, MediaSlot> = {
  /* ---------- HOME ---------- */
  /*
   * Drone timelapse (Trial_07.mov): end dissolves into the start so it loops seamlessly.
   * Encoded H.264, no audio: 1920px ≈ 4.5 MB (desktop), 1280px ≈ 2.6 MB (phones).
   * Visitors with "reduce motion" turned on get the still poster instead.
   */
  "home.hero": {
    type: "video",
    aspect: "16 / 9",
    shot: "10–20s loop: drone push-in or timelapse over an active site — machines moving, crew visible",
    grade: "warm-daylight",
    alt: "Overhead drone timelapse of an excavator loading broken concrete into a dump truck",
    src: "/media/hero-1920.mp4",
    srcMobile: "/media/hero-1280.mp4",
    poster: "/media/hero-poster.jpg",
  },
  "home.svc.photo": {
    type: "photo",
    aspect: "4 / 5",
    shot: "Operator in the cab or crew mid-task, shallow depth of field",
    grade: "warm-daylight",
    alt: "Excavator operator loading a dump trailer from a pile of broken concrete",
    src: "/media/loadingTruck-864.jpg",
    srcset: "/media/loadingTruck-864.jpg 864w, /media/loadingTruck-1728.jpg 1728w",
  },
  /* homePageVideo4_5.mp4, centre-cropped to 4:5 (864×1080), audio dropped, ≈ 4.4 MB. */
  "home.svc.video": {
    type: "video",
    aspect: "4 / 5",
    shot: "6s loop: gimbal tracking shot following a crew member across the site",
    grade: "warm-daylight",
    alt: "Overhead night drone shot of an excavator breaking up concrete under work lights",
    src: "/media/home-services.mp4",
    poster: "/media/home-services-poster.jpg",
  },
  /* DJI top-down of a roof tear-off, centre-cropped to 4:5. */
  "home.svc.drone": {
    type: "photo",
    aspect: "4 / 5",
    shot: "Top-down drone frame of an active site",
    grade: "warm-daylight",
    alt: "Top-down drone photo of a roofing crew stripping a house between neighbouring roofs",
    src: "/media/aerial-topdown-4x5.jpg",
  },
  "home.cta": {
    type: "photo",
    aspect: "21 / 9",
    shot: "Wide aerial over an active site",
    grade: "warm-daylight",
    alt: "Aerial view of a roofing crew working on a house in a tree-lined neighbourhood",
    src: "/media/aerial-roofline-2400.jpg",
    srcset: "/media/aerial-roofline-1200.jpg 1200w, /media/aerial-roofline-2400.jpg 2400w",
  },
  /* Demolition shoot, 17 Jun 2026 — originals in archive/media/ (too big for public/), web sizes in /media/portfolio/. */
  "home.field.bucket": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Low-angle bucket close-up, operator in cab",
    grade: "warm-daylight",
    alt: "Low-angle view of a CAT excavator bucket resting on broken concrete, operator in the cab",
    src: "/media/portfolio/20260617-6f4a0050-1600.jpg",
    srcset: "/media/portfolio/20260617-6f4a0050-800.jpg 800w, /media/portfolio/20260617-6f4a0050-1600.jpg 1600w",
  },
  "home.field.storefront": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Wide-angle excavator against the building",
    grade: "editorial-mono",
    alt: "Black-and-white wide-angle photo of an excavator clearing concrete beside a retail building",
    src: "/media/portfolio/20260617-6f4a0055-1600.jpg",
    srcset: "/media/portfolio/20260617-6f4a0055-800.jpg 800w, /media/portfolio/20260617-6f4a0055-1600.jpg 1600w",
  },
  "home.field.reach": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Boom at full reach over the rubble pile",
    grade: "editorial-mono",
    alt: "Monochrome photo of an excavator arm reaching over a pile of demolished concrete slabs",
    src: "/media/portfolio/20260617-6f4a0159-1600.jpg",
    srcset: "/media/portfolio/20260617-6f4a0159-800.jpg 800w, /media/portfolio/20260617-6f4a0159-1600.jpg 1600w",
  },

  /* ---------- SERVICES ---------- */
  "services.social": {
    type: "video",
    aspect: "9 / 16",
    shot: "A real vertical reel cut from a client shoot (15–30s)",
    grade: "warm-daylight",
    alt: "Vertical social reel of a roofing crew installing shingles",
    src: "/media/vertical-pnw-roofing.mp4",
    poster: "/media/vertical-pnw-roofing-poster.jpg",
  },

  /* ---------- PHOTOGRAPHY ---------- */
  "photo.hero": {
    type: "photo",
    aspect: "16 / 9",
    shot: "Wide establishing shot of a project at golden hour",
    grade: "warm-daylight",
    alt: "Roofing crew installing new shingles on a residential home with conveyor lift and debris container",
    src: "/media/drone-roof-crew-2400.jpg",
    srcset: "/media/drone-roof-crew-1200.jpg 1200w, /media/drone-roof-crew-2400.jpg 2400w",
  },
  "photo.grid.progress": {
    type: "photo",
    aspect: "16 / 9",
    shot: "Progress: same angle, mid-build",
    grade: "warm-daylight",
    alt: "Roofing crew mid tear-off, seen from a drone above the street",
    src: "/media/aerial-roofline-1200.jpg",
    srcset: "/media/aerial-roofline-1200.jpg 1200w, /media/aerial-roofline-2400.jpg 2400w",
  },
  "photo.grid.crew": { type: "photo", aspect: "4 / 5", shot: "Crew portrait — natural, on site, PPE on", grade: "warm-daylight", alt: "Crew portrait" },
  "photo.grid.detail": {
    type: "photo",
    aspect: "8 / 5",
    shot: "Material detail: rebar, form edge, finish texture",
    grade: "editorial-mono",
    alt: "Close-up of construction plans, shallow depth of field",
    src: "https://photos.smugmug.com/IDEAL-Homes/i-JFdr97z/0/Kv9wQG7X9kDkcdjLWCNxFksLd54rTKhPdXrRRXPFh/X3/BW_Plans_macro-2-X3.jpg",
    srcset:
      "https://photos.smugmug.com/IDEAL-Homes/i-JFdr97z/0/Mx22qjGS6K8TfjTGCNPwx6xvn9C2VVZ4PhXRhB2Hb/X2/BW_Plans_macro-2-X2.jpg 1280w, " +
      "https://photos.smugmug.com/IDEAL-Homes/i-JFdr97z/0/Kv9wQG7X9kDkcdjLWCNxFksLd54rTKhPdXrRRXPFh/X3/BW_Plans_macro-2-X3.jpg 1600w, " +
      "https://photos.smugmug.com/IDEAL-Homes/i-JFdr97z/0/NHvbGBcRndQqBrBwBNHhZtL3CWKcNTtZsb4xZcmV6/X4/BW_Plans_macro-2-X4.jpg 2048w",
  },
  "photo.grid.equipment": {
    type: "photo",
    aspect: "4 / 5",
    shot: "Equipment hero shot, low angle",
    grade: "warm-daylight",
    alt: "Excavator working a pile of broken concrete under a clear sky",
    src: "/media/loadingTruck-864.jpg",
    srcset: "/media/loadingTruck-864.jpg 864w, /media/loadingTruck-1728.jpg 1728w",
  },
  "photo.grid.aerial": {
    type: "photo",
    aspect: "16 / 9",
    shot: "Top-down drone frame showing site layout",
    grade: "warm-daylight",
    alt: "Top-down drone photo of a roof tear-off between neighbouring houses",
    src: "/media/aerial-topdown-1200.jpg",
    srcset: "/media/aerial-topdown-1200.jpg 1200w, /media/aerial-topdown-2400.jpg 2400w",
  },
  "photo.grid.night": {
    type: "photo",
    aspect: "4 / 5",
    shot: "Night work under lights",
    grade: "blue-hour",
    alt: "Overhead night shot of an excavator breaking up concrete under work lights",
    src: "/media/home-services-poster.jpg",
  },
  "photo.grid.finished": { type: "photo", aspect: "4 / 5", shot: "Finished project, clean site, client-ready", grade: "warm-daylight", alt: "Completed project" },

  /* ---------- VIDEO ---------- */
  "video.hero": {
    type: "video",
    aspect: "16 / 9",
    shot: "Drone flyover (already wired to your SmugMug clip)",
    grade: "warm-daylight",
    alt: "Drone footage of a jobsite",
    src: "https://photos.smugmug.com/RebiuldWeb/i-ZnVBKGh/0/KQ9wsS75zkbfrQTHZvKhB27CZGDCLw7MWMGQD96CT/1920/DJI_20250602130614_0246_D-1920.mp4",
  },
  /* "LoadingTruck - Trim" re-encoded: 1920px H.264, no audio, ~4.9 MB. */
  "video.fmt.recruiting": {
    type: "video",
    aspect: "16 / 9",
    shot: "Clip from a 60–90s recruiting / company film",
    grade: "editorial-mono",
    alt: "Black-and-white clip of an excavator loading a dump truck",
    src: "/media/loading-truck-1920.mp4",
    poster: "/media/loading-truck-poster.jpg",
  },
  /* LoadingTrucks.mp4 re-encoded: 1920px H.264, audio dropped (plays muted on loop), ~9.8 MB. */
  "video.band.loading": {
    type: "video",
    aspect: "16 / 9",
    shot: "Excavator loading broken concrete into a dump truck, colour",
    grade: "warm-daylight",
    alt: "Yellow excavator loading broken concrete into a dump truck",
    src: "/media/loading-trucks-color-1920.mp4",
    poster: "/media/loading-trucks-color-poster.jpg",
  },
  "video.fmt.timelapse": {
    type: "video",
    aspect: "16 / 9",
    shot: "Progress timelapse, fixed camera, groundbreak → close-out",
    grade: "warm-daylight",
    alt: "Overhead drone timelapse of an excavator loading broken concrete into a dump truck",
    src: "/media/hero-1920.mp4",
    srcMobile: "/media/hero-1280.mp4",
    poster: "/media/hero-poster.jpg",
  },
  /* PNW Platinum Roofing reel (pnwRoofing.mp4): 720×1280 H.264, audio dropped since tiles play muted. */
  "video.fmt.vertical": {
    type: "video",
    aspect: "9 / 16",
    shot: "Vertical cut, 15–30s, captions burned in",
    grade: "warm-daylight",
    alt: "Vertical social reel of a roofing crew installing shingles",
    src: "/media/vertical-pnw-roofing.mp4",
    poster: "/media/vertical-pnw-roofing-poster.jpg",
  },
  "video.fmt.testimonial": { type: "video", aspect: "16 / 9", shot: "Client or owner on camera, site behind them", grade: "warm-daylight", alt: "Client testimonial still" },

  /* ---------- DRONE ---------- */
  "drone.hero": {
    type: "video",
    aspect: "16 / 9",
    shot: "Drone flyover of an active site",
    grade: "warm-daylight",
    alt: "Overhead drone timelapse of an excavator loading broken concrete into a dump truck",
    src: "/media/hero-1920.mp4",
    srcMobile: "/media/hero-1280.mp4",
    poster: "/media/hero-poster.jpg",
  },
  "drone.night": {
    type: "video",
    aspect: "4 / 5",
    shot: "Night flight over work under lights",
    grade: "blue-hour",
    alt: "Overhead night drone shot of an excavator breaking up concrete under work lights",
    src: "/media/home-services.mp4",
    poster: "/media/home-services-poster.jpg",
  },
  "drone.topdown": {
    type: "photo",
    aspect: "4 / 5",
    shot: "Top-down frame",
    grade: "warm-daylight",
    alt: "Top-down drone photo of a roof tear-off between neighbouring houses",
    src: "/media/aerial-topdown-4x5.jpg",
  },
  "drone.oblique": {
    type: "photo",
    aspect: "16 / 9",
    shot: "Oblique aerial showing the job in context",
    grade: "warm-daylight",
    alt: "Aerial view of a roofing crew working on a house in a tree-lined neighbourhood",
    src: "/media/aerial-roofline-2400.jpg",
    srcset: "/media/aerial-roofline-1200.jpg 1200w, /media/aerial-roofline-2400.jpg 2400w",
  },
  "drone.low": {
    type: "photo",
    aspect: "16 / 9",
    shot: "Low hover at roof height",
    grade: "warm-daylight",
    alt: "Drone shot at roof height of two roofers working on a ridge",
    src: "/media/drone-roof-crew-2400.jpg",
    srcset: "/media/drone-roof-crew-1200.jpg 1200w, /media/drone-roof-crew-2400.jpg 2400w",
  },

  /* ---------- WORK COVERS ---------- */
  "work.cover.dirt-work": { type: "photo", aspect: "3 / 2", shot: "Dirt Work cover", grade: "warm-daylight", alt: "Dirt work project" },
  "work.cover.concrete": { type: "photo", aspect: "3 / 2", shot: "Concrete cover", grade: "warm-daylight", alt: "Concrete project" },
  "work.cover.demo": { type: "photo", aspect: "3 / 2", shot: "Demolition cover", grade: "warm-daylight", alt: "Demolition project" },
  "work.cover.roofing": { type: "photo", aspect: "3 / 2", shot: "Roofing cover", grade: "warm-daylight", alt: "Roofing project" },

  /* ---------- LOCATIONS (one photo per state page — see src/data/locations.ts) ---------- */
  "locations.washington": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Finished residential or commercial exterior — Washington project",
    grade: "warm-daylight",
    alt: "Paver walkway between two new townhomes with mint-green doors",
    src: "/media/portfolio/20251210-hbuilds-seattle-21-1600.jpg",
    srcset: "/media/portfolio/20251210-hbuilds-seattle-21-800.jpg 800w, /media/portfolio/20251210-hbuilds-seattle-21-1600.jpg 1600w",
  },
  "locations.oregon": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Trade crew at work — Oregon project",
    grade: "warm-daylight",
    alt: "Roofer nailing shingles with a pneumatic nailer",
    src: "/media/portfolio/pnw-platinum-roofing-12-1600.jpg",
    srcset: "/media/portfolio/pnw-platinum-roofing-12-800.jpg 800w, /media/portfolio/pnw-platinum-roofing-12-1600.jpg 1600w",
  },
  "locations.idaho": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Heavy equipment or fleet on an active site — Idaho project",
    grade: "warm-daylight",
    alt: "Roll-off truck with headlights on, yellow dumpster loaded, excavators behind",
    src: "/media/portfolio/20251220-captainhook-newtruck-32-1600.jpg",
    srcset: "/media/portfolio/20251220-captainhook-newtruck-32-800.jpg 800w, /media/portfolio/20251220-captainhook-newtruck-32-1600.jpg 1600w",
  },
  "locations.alaska": {
    type: "photo",
    aspect: "3 / 2",
    shot: "Waterfront or remote heavy-civil site — Alaska project",
    grade: "warm-daylight",
    alt: "Orange-boom excavator working a rubble pile at a waterfront site",
    src: "/media/portfolio/demo-2-1600.jpg",
    srcset: "/media/portfolio/demo-2-800.jpg 800w, /media/portfolio/demo-2-1600.jpg 1600w",
  },

  /* ---------- ABOUT / CONTACT ---------- */
  "about.portrait": {
    type: "photo",
    aspect: "4 / 5",
    shot: "You, on a jobsite, camera in hand — real, not posed in a studio",
    grade: "editorial-mono",
    alt: "Founder of Invision Creative on a jobsite",
    src: "https://photos.smugmug.com/Gallery-42326-124-PM/i-nhVcBVj/0/Lt8KDtRHfbSbGV6fg4tHSV4mWZDB7p3gFkVRt3CTv/L/y8mnr9yp-L.png",
  },
  "contact.side": {
    type: "photo",
    aspect: "4 / 5",
    shot: "Site walkthrough with a client — hard hats, plans in hand",
    grade: "warm-daylight",
    alt: "Excavator working a pile of broken concrete under a clear sky",
    src: "/media/loadingTruck-864.jpg",
    srcset: "/media/loadingTruck-864.jpg 864w, /media/loadingTruck-1728.jpg 1728w",
  },
};
