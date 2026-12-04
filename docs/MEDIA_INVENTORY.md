# Media Inventory — Astro site (`site/`)

Individual photo/video holders only (heroes, tiles, covers). Galleries are excluded.
Source of truth: `site/src/data/media.ts`. Snapshot: 2026-10-26.

## Totals

| | Count |
|---|---|
| **Unique holders** | **30** |
| Photos | 21 |
| Videos | 9 |
| Filled | 9 |
| Still empty (placeholder) | 21 |

## By category

| Category | Holders | Filled |
|---|---|---|
| Demolition | 4 | 3 |
| Roofing | 4 | 2 |
| Dirt work | 2 | 0 |
| Concrete | 2 | 0 |
| General jobsite / progress | 5 | 0 |
| Crew & people | 4 | 0 |
| Aerial | 2 | 1 |
| Equipment | 1 | 0 |
| Detail | 1 | 1 |
| Tech / screen capture | 4 | 1 |
| Founder portrait | 1 | 1 |
| **Total** | **30** | **9** |

## Every holder

| # | Slot | Page | Type | Category | Status |
|---|---|---|---|---|---|
| 1 | `home.hero` | Home hero | Video | Demolition | ✅ Filled |
| 2 | `home.svc.photo` | Home + Services (Photography tile) | Photo | Demolition | ✅ Filled |
| 3 | `home.svc.video` | Home + Services (Video tile) | Video | Demolition | ✅ Filled |
| 4 | `home.svc.3d` | Home + Services (3D tile) | Video | Tech / screen capture | ✅ Filled |
| 5 | `home.svc.ai` | Home + Services (AI tile) | Photo | Tech / screen capture | ⬜ Empty |
| 6 | `home.work.dirt-work` | Home featured work | Photo | Dirt work | ⬜ Empty |
| 7 | `home.work.concrete` | Home featured work | Photo | Concrete | ⬜ Empty |
| 8 | `home.work.roofing` | Home featured work | Photo | Roofing | ⬜ Empty |
| 9 | `home.cta` | CTA band (bottom of most pages) | Photo | General jobsite (dusk) | ⬜ Empty |
| 10 | `services.social` | Services + Social media | Video (vertical) | General jobsite | ⬜ Empty |
| 11 | `photo.hero` | Photography hero | Photo | Roofing | ✅ Filled |
| 12 | `photo.grid.progress` | Photography grid | Photo | General / progress | ⬜ Empty |
| 13 | `photo.grid.crew` | Photography grid | Photo | Crew & people | ⬜ Empty |
| 14 | `photo.grid.detail` | Photography grid | Photo | Detail | ✅ Filled |
| 15 | `photo.grid.equipment` | Photography grid | Photo | Equipment | ⬜ Empty |
| 16 | `photo.grid.aerial` | Photography grid | Photo | Aerial | ⬜ Empty |
| 17 | `photo.grid.finished` | Photography grid | Photo | General / finished project | ⬜ Empty |
| 18 | `video.hero` | Videography hero | Video | Aerial | ✅ Filled |
| 19 | `video.fmt.recruiting` | Videography formats | Video | Crew & people | ⬜ Empty |
| 20 | `video.fmt.timelapse` | Videography formats | Video | General / progress | ⬜ Empty |
| 21 | `video.fmt.vertical` | Videography formats | Video (vertical) | Roofing | ✅ Filled |
| 22 | `video.fmt.testimonial` | Videography formats | Video | Crew & people (client) | ⬜ Empty |
| 23 | `3d.ortho` | 3D scanning + Photogrammetry | Photo | Tech / screen capture | ⬜ Empty |
| 24 | `ai.hero` | AI integrations hero | Photo | Tech / screen capture | ⬜ Empty |
| 25 | `work.cover.dirt-work` | Work index cover | Photo | Dirt work | ⬜ Empty |
| 26 | `work.cover.concrete` | Work index cover | Photo | Concrete | ⬜ Empty |
| 27 | `work.cover.demo` | Work index cover | Photo | Demolition | ⬜ Empty |
| 28 | `work.cover.roofing` | Work index cover | Photo | Roofing | ⬜ Empty |
| 29 | `about.portrait` | About | Photo | Founder portrait | ✅ Filled |
| 30 | `contact.side` | Contact | Photo | Crew & people (client walkthrough) | ⬜ Empty |

## Not counted above

- **About "My Story" images:** 5 more photos, hard-coded in `site/src/data/myStory.ts`. They're all filled and are personal photos, not trade photos.
- **Interactive 3D splat viewer:** shown on Home, 3D scanning and Gaussian splatting.
- **360° panorama:** on the Concrete work page.
- **Galleries:** the SmugMug albums on `/work/[trade]`.
