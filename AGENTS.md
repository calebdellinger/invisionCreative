# AGENTS — Invision Creative

Use this file so automated agents (Cursor, Claude, CI bots) align with repo intent.

## Product

- **Invision Creative** — photography, video, drone & 3D scanning and AI integrations **for construction & trades** (primary niche).
- **Social media** is offered **only as an add-on** to a photo or video package. Never present it as a standalone service or monthly plan.
- **Sister brand:** Invision Marketing (`https://invisionmarketing.io/`) — websites, SEO, paid media. Creative = green, Marketing = purple. Purple appears only on the Marketing cross-link.

## Repository layout

| Path | Role |
|------|------|
| `web/` | Next.js 16 app (deploy from this folder). |
| `web/src/data/site.ts` | Site copy: name, email, nav, services, use cases, process, hero headline. |
| `web/src/data/media.ts` | **Media manifest** — every photo/video slot, its shot brief and colour grade. Set `src` to fill. |
| `web/src/data/trades.ts` | Portfolio collections (SmugMug album keys). Add an entry to add a trade/industry. |
| `web/src/components/ui/` | Primitives: `MediaFrame`, `SlotNote`, `SplatViewer`, buttons, sections, FAQ. |
| `web/src/app/portal/` | Client portal (Supabase auth + SmugMug). **Change styling only — never logic.** |
| `docs/WEBSITE_LAYOUT.md` | Route map + design system. |
| `docs/REDESIGN_PLAN.md` | Oct 2026 construction-first redesign plan, slot map, grading guide. |
| `archive/` | Unused/oversized media moved out of `public/` (gitignored, not deployed). |

## Implementation conventions

- TypeScript, App Router, Tailwind v4. Tokens live in `web/src/app/globals.css` (`bg-ink`, `text-bone`, `text-muted`, `bg-brand`…). Don't hard-code hex colours in components.
- **Dark base sitewide.** Two self-hosted fonts: Archivo (`.font-display`, expanded) and Inter (body).
- **No unsourced statistics.** Only publish numbers that come from real client results or a cited source.
- Every photo/video spot goes through `<MediaFrame slot="…" />` so it shows a labelled placeholder until filled.
- SmugMug is only ever called on the server (`lib/smugmug.ts` uses secrets).
- Contact form uses Netlify Forms: field names in `components/site/ContactForm.tsx` must match `public/__forms.html`.

## Commands

```bash
cd web
npm install
npm run dev
npm run build
```
