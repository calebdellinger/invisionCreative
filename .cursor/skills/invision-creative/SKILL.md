---
name: invision-creative
description: >-
  Work on the Invision Creative Next.js site in web/ — construction-first, dark base,
  Archivo + Inter, MediaFrame slots, social as add-on only, portal logic untouchable.
---

# Invision Creative — project skill

## When to use

- Editing or adding pages under `web/src/app/`.
- Filling photo/video slots, adding a portfolio trade, or changing site copy.

## Where things live

- Copy & settings: `web/src/data/site.ts`
- Media slots (shot brief + grade): `web/src/data/media.ts` — set `src` / `poster` to fill
- Portfolio trades (SmugMug albums): `web/src/data/trades.ts`
- Primitives: `web/src/components/ui/` (MediaFrame, SlotNote, SplatViewer, ButtonLink, Section, Faq)
- Page building blocks: `web/src/components/site/` (PageHero, CtaBand, FeatureGrid, WorkGallery)

## Rules

See `AGENTS.md` and `.cursor/rules/invision-creative.mdc`. Never change logic in `web/src/app/portal/` or `web/src/lib/supabase/`.
