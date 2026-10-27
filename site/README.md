# Invision Creative — website

Astro on Cloudflare Workers. Replaces the Next.js site in `../web` (kept for reference — don't deploy it).

## Day to day

```bash
npm run dev       # http://localhost:4321 (runs on Cloudflare's local runtime)
npm run build     # type-check + production build
npm run preview   # run the production build locally — closest to live
npm run deploy    # build + deploy to Cloudflare
```

Local secrets live in `.dev.vars` (copy `.dev.vars.example`). Public build values live in `.env` (copy `.env.example`). Neither is committed.

## How it's put together

| What | How |
|---|---|
| Most pages | Pre-built static HTML (`src/pages/**/*.astro`). No server cost. |
| `/work`, `/work/[trade]` | Rendered in the Worker, pulls from SmugMug, edge-cached 1 hour (`Astro.cache`). |
| Portfolio | SmugMug album `Construction Portfolio` (key in `src/data/trades.ts`). Edit the album in SmugMug; the site follows within an hour. |
| Photos | Served from SmugMug's CDN at ready-made sizes (`srcset`). One API call per album. |
| Contact form | `src/pages/api/contact.ts` → Cloudflare Email to one fixed inbox. Turnstile + honeypot for spam. |
| Copy & settings | `src/data/site.ts`. Photo/video slots: `src/data/media.ts`. |
| Old URLs | `public/_redirects`. |

## Launch checklist (one-time, in the Cloudflare dashboard)

1. **Add your domain** to Cloudflare (DNS). Everything below depends on it.
2. **Email Routing** → enable for invisioncreative.io → **Destination addresses** → add and verify the Gmail in `wrangler.jsonc` (`CONTACT_TO_ADDRESS`).
3. **Email sending**: onboard the domain so `website@invisioncreative.io` (`CONTACT_FROM_ADDRESS`) can send. Until this is done, the form will return "temporarily unavailable".
4. **Turnstile** → add a widget for invisioncreative.io → put the **site key** in `.env` as `PUBLIC_TURNSTILE_SITE_KEY`, and the **secret key** with `npx wrangler secret put TURNSTILE_SECRET_KEY`. (The keys in the example files are Cloudflare's test keys — they let everything through.)
5. **SmugMug key**: `npx wrangler secret put SMUGMUG_API_KEY`.
6. `npx wrangler login`, then `npm run deploy`.
7. **Workers & Pages → your worker → Settings → Domains** → add `invisioncreative.io` and `www`.
8. Submit a real inquiry on the live site and confirm it lands in your inbox.

Optional: connect the GitHub repo under **Workers → Settings → Builds** so every push deploys. Add `PUBLIC_TURNSTILE_SITE_KEY` as a build variable there.

## Known gaps

- **Dirt Work, Concrete and Demolition** point at SmugMug albums that no longer exist (`src/data/trades.ts`), so those pages show "photos on the way". Point them at the right albums.
- The 3D scan (`public/gaussian-splatting-files`, 24.1 MB) is close to Cloudflare's 25 MB per-file limit. Move larger scans to R2.
- Media slots in `src/data/media.ts` still show placeholders until you add photos and video.
- Privacy and Terms are starter text. Have them reviewed.
