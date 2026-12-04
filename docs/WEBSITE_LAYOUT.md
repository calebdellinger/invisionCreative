# Invision Creative — site layout

Construction-first. Visual arm of the Invision family: photo, video, drone & 3D, AI. Social = add-on only.

## Routes

| Route | Purpose |
|---|---|
| `/` | Video hero ("Proof of work."), use cases, 4 services, featured work, live 3D scan, shoot-day deliverables + social add-on note, process, CTA |
| `/work` | Portfolio index: trade covers + latest SmugMug photos |
| `/work/[trade]` | Trade gallery (dirt-work, concrete, demo, roofing) — server-fetched from SmugMug |
| `/services` | Overview + social add-on band |
| `/services/photography` · `/videography` · `/ai-integrations` · `/social-media` | Service pages |
| `/services/3d-scanning` (+ `/gaussian-splatting`, `/photogrammetry`) | Drone & 3D |
| `/about` · `/contact` · `/privacy` · `/terms` | |
| `/portal/*` | Client portal (login, albums, downloads) |

Redirects (next.config.ts): `/showroom/*` → `/work/*`, `/pricing` → `/contact`, old social platform pages → `/services/social-media`, `/internal/*` → `/`.

## Design system

- Dark base `#0B0B0A`, warm stone neutrals, bone text `#F2EFE9`.
- Green `#50A12A` (buttons/large text), `#6CC04A` (small text on dark). Purple `#8B5CF6` only for Invision Marketing.
- Archivo (display, expanded uppercase) + Inter (body). Mono labels use the system monospace.
- Survey-mark motif: bracket corners (`.survey`), grid hatching, build-phase ruler in the hero.

## Media

See `web/src/data/media.ts` and `docs/REDESIGN_PLAN.md` §4–5 for the slot map and grading guide.
Video: H.264 MP4, ≤1920px, 10–20s loops, muted, with a poster still. Never `.mov` in `public/`.
