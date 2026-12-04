# Invision Creative — Construction-First Redesign Plan

_October 2026 · Primary niche: construction & trades · Built on your local copy, not committed_

**Status: implemented.** Production build passes, all routes return 200, old URLs redirect. Client-portal logic verified byte-for-byte unchanged (only `className` values and the logo file differ).

## 1. Positioning

**One line:** Photo, video, drone/3D and AI for construction companies.
**Hero headline:** "Proof of work." — contractors win bids, recruit crews and keep owners happy with proof. That's what we sell.
**Pillars (in order):** Photography → Video → Drone & 3D Scanning → AI Integrations.
**Social media:** offered **only as an add-on to a photo or video package** — stated plainly on the Services page, Video page and a short `/services/social-media` page. No standalone management, no monthly social tiers.
**Door left open for other niches:** an `industries` data file + `/work/[trade]` pattern so a second industry can be added later without redesign.

## 2. Information architecture

| Route | Status | Notes |
|---|---|---|
| `/` | **Rebuilt** | New hero, services, featured work, live 3D scan, process, CTA |
| `/services` | **Rebuilt** | 4 pillars + "social is bundled" band |
| `/services/photography` | **Rebuilt** | Construction use-cases, deliverables, FAQ |
| `/services/videography` | **Rebuilt** | Formats, one-shoot-many-cuts, social add-on |
| `/services/3d-scanning` | **Rebuilt** | "Drone & 3D Scanning" overview + live splat viewer |
| `/services/3d-scanning/gaussian-splatting` | **Rebuilt (lean)** | Keeps the live viewer |
| `/services/3d-scanning/photogrammetry` | **Rebuilt (lean)** | |
| `/services/ai-integrations` | **Rebuilt** | Toned down: 3 concrete construction use-cases, no unsourced stats |
| `/services/ai-integrations/architecture` | **Removed** → redirect to AI page | Glossary added no sales value |
| `/services/social-media` | **Rebuilt (short)** | "Add-on only" explanation |
| `/services/social-media/{instagram,tiktok,facebook,youtube}` | **Removed** → redirect | |
| `/work` (was `/showroom`) | **Rebuilt** | SmugMug-driven portfolio, real empty/error states |
| `/work/{dirt-work,concrete,demo,roofing}` | **Rebuilt** | Fixed: SmugMug now fetched on the server (was broken in browser) |
| `/showroom/*` | Redirect → `/work/*` | Keeps old links alive |
| `/about` | **Restyled** | Real portrait slot; AI-generated "8th grade" image flagged for replacement |
| `/contact` | **Rebuilt** | **Working form** (Netlify Forms), budget + timeline fields |
| `/privacy`, `/terms` | **New** | Starter text — have it reviewed |
| `/pricing` | **Removed** → redirect `/contact` | Per your call |
| `/internal/*` + `/api/internal/*` + `/api/pricing-travel` | **Removed** | Team area not kept |
| `/portal/*` + `/api/portal/*` | **Design/colour only** | Zero logic changes; verified by diff |

## 3. Visual system

- **Dark base** (`#0B0B0A`), warm "stone" greys, white type. Light sections only where deliberate.
- **One green**: `#50A12A` (buttons, icons, large text) + `#6CC04A` for small text on dark (passes contrast). Purple `#8B5CF6` only on the Invision Marketing link.
- **Two fonts, self-hosted** (no Google fetch at build): **Archivo** (display, wide/condensed axes — industrial feel) + **Inter** (body). Drops Fraunces, Plus Jakarta, Montserrat.
- **Survey-mark motif**: corner brackets, grid ticks and coordinate labels — a nod to site layout/surveying. Used sparingly.
- **`MediaFrame` component**: every photo/video spot renders a labelled placeholder (type, aspect, shot, grade) until you drop a file path into `src/data/media.ts`. One file to fill the whole site.

## 4. Photo vs. video — slot map

Fill these in `web/src/data/media.ts` (set `src`, and `poster` for videos).

| Slot ID | Page | Type | Aspect | Shot to find | Grade |
|---|---|---|---|---|---|
| `home.hero` | Home | **VIDEO** 10–20s loop, muted | 16:9 (+ 9:16 mobile crop) | Drone push-in or timelapse over an active site; machines moving | Warm Daylight |
| `home.hero.poster` | Home | PHOTO | 16:9 | First frame of the hero video | Warm Daylight |
| `home.svc.photo` | Home | PHOTO | 4:5 | Operator in cab / crew mid-task, shallow depth | Warm Daylight |
| `home.svc.video` | Home | **VIDEO** 6s loop | 4:5 | Gimbal tracking shot following a crew member | Warm Daylight |
| `home.svc.3d` | Home | **VIDEO** 6s loop | 4:5 | Screen recording orbiting a splat / point cloud | Neutral (screen) |
| `home.svc.ai` | Home | PHOTO | 4:5 | Real report/dashboard on a tablet held on site | Warm Daylight |
| `home.work.1-3` | Home | PHOTO | 3:2 | Best frame from Dirt Work, Concrete, Roofing albums | Warm Daylight |
| `home.cta` | Home | PHOTO | 21:9 | End-of-day wide: crew/equipment, sky still lit | Blue Hour |
| `services.*` (4) | Services | photo/video mirrors home cards | 3:2 | Same subjects, wider framing | Warm Daylight |
| `services.social` | Services | **VIDEO** | 9:16 | A real vertical reel cut from a shoot | Warm Daylight |
| `photo.hero` | Photography | PHOTO | 16:9 | Wide establishing shot, golden hour | Warm Daylight |
| `photo.grid.1-6` | Photography | PHOTO | mixed | Progress · crew portrait · material detail · equipment · aerial · finished project | Warm Daylight |
| `video.hero` | Videography | **VIDEO** | 16:9 | _Already wired_ to your SmugMug DJI clip | Warm Daylight |
| `video.fmt.1-4` | Videography | **VIDEO** (poster stills) | 16:9 / 9:16 | Recruiting film · progress timelapse · vertical reel · client testimonial | Warm Daylight |
| `3d.hero` | 3D | **Interactive** | 16:9 | _Already wired_: live excavator splat | — |
| `3d.ortho` | Photogrammetry | PHOTO (screen) | 16:9 | Orthomosaic or point cloud screenshot | Neutral |
| `ai.hero` | AI | PHOTO (screen) | 16:9 | Real output: auto-built daily log / volume report | Neutral |
| `work.cover.*` (4) | Work | PHOTO | 3:2 | Cover frame per trade | Warm Daylight |
| `about.portrait` | About | PHOTO | 4:5 | **You, on a site, with a camera** | Editorial Mono **or** Warm |
| `contact.side` | Contact | PHOTO | 4:5 | Site walkthrough with a client | Warm Daylight |

**Rule of thumb:** video where motion *is* the proof (hero, video service, 3D, social reel). Photo everywhere else — it loads faster and reads instantly.

## 5. Colour grading direction

**Default look — "Warm Daylight"** (≈85% of the site)
- Highlights warm cream `#E9DCC6`, midtones earthy `#8A7A63`, shadows neutral-cool `#1B1E1F`.
- Blacks slightly lifted (don't crush — the site background is already near-black, crushed shadows disappear into it).
- Saturation −10 to −15%, but **keep safety yellow/orange and hi-vis true** — that's the industry's visual signature.
- Medium contrast, clean whites on concrete. Golden hour or bright overcast preferred.
- Avoid heavy teal/orange and neon greens (they fight the brand green).

**Accent look — "Blue Hour"** (CTA band, maybe one more): cool shadows `#16202A`, warm practicals/work lights, deeper contrast.

**B&W — "Editorial Mono"**: About page and at most one quote band. **Pushback:** don't run the portfolio in B&W. Construction buyers judge material, finish and site cleanliness — colour carries that information, and a mono portfolio on a dark site reads as a moody art project rather than a production partner. Use B&W as a signature moment, not the default.

## 6. Code cleanup & efficiency

- Remove ~10k lines: pricing system (`BundlePricingBuilder`, `pricingScaffold`, `SocialSellingSheet`…), 14 orphaned components, simulators, the internal team area, `test-pricing.ts`.
- Fix bug: trade showcase pages called SmugMug **from the browser** (secrets unavailable → always failed). Now server-fetched with 1-hour caching.
- Security: removed the public `/api/smugmug/album/[key]/media` route — anyone could list any album (including private client albums) through your API credentials. The portal never used it.
- Remove Showroom random shuffle (caused hydration mismatches) and the 1.8s scroll-locking page loader.
- One `ServicePage` template + `Section`/`MediaFrame`/`FAQ` primitives replace five bespoke 500–900 line pages.
- Fonts self-hosted (2 families, 2 files) — faster, and builds no longer depend on Google.
- `sitemap.ts`, `robots.ts`, default Open Graph metadata, JSON-LD `LocalBusiness` on home, H1 on every page.
- Remove global `img { pointer-events:none }`.
- Unused heavy media moved out of `web/public` into `/archive` (gitignored): ~770MB of `.mov`, 14–35MB JPEGs.
- Drop unused deps: `gsap`, `@gsap/react`, `@playcanvas/supersplat-viewer` (viewer is already vendored in `public/viewer`).

## 7. Things only you can do

1. Shoot/choose media for the slot map (start with `home.hero`).
2. Confirm real capabilities before publishing 3D/AI copy (RTK/GCP accuracy, file formats you actually deliver).
3. Add 3–5 real client names/logos (only with permission).
4. Enable **Netlify Forms** notifications (Site → Forms → Notifications → email).
5. Have Privacy/Terms reviewed.
6. Pick hero headline: "Proof of work." (default) — alternates listed in `src/data/site.ts`.

## 8. Copy to confirm before going live

I wrote these as reasonable defaults — change anything that isn't true for you (most live in `web/src/data/site.ts` or the page files):

- "40–80 graded photos" per shoot, "60–90s film", ~1 week turnaround, rush available (Photography + Home).
- "Reply within one business day" (Contact, CTA band).
- FAA Part 107 drone flying (Videography FAQ).
- AI page: "no training third-party models on your files" — only keep if your stack guarantees it.
- Photogrammetry deliverable formats (GeoTIFF, DSM/DTM, OBJ, LAS).
- Service area "Pacific Northwest" (footer + structured data).
- About page: the "8th Grade" image is AI-generated — replace it with a real photo; a photographer's own story should use real images.
- Fill the social profile URLs in `site.ts` (they're hidden until set).

## 9. Existing photos worth trying in slots

Moved to `/archive/public-unused` but real and on-brand: `DJI_20250602131946_0254_D.jpg` (aerial → `home.work.dirt-work` or `photo.grid.aerial`), `6F4A3492.jpg`, `6F4A8380-2.jpg`, `badass.jpg`, `droneShotHero.jpg`. Export them at 2400px long edge / ~80% JPEG into `web/public/media/` before using (originals are 14–35MB).
