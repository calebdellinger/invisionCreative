# Cloudflare launch guide — invisioncreative.io

The Astro site in `site/` deploys as a **Cloudflare Worker with static assets**:
pages are pre-built HTML, and only `/api/*` (contact form, panorama proxy) runs
as code. It currently deploys to `preview.invisioncreative.io` behind
Cloudflare Access.

Do the steps in order. Commands run from the `site/` folder.

---

## What's already done in the code

- **Large media moved off the deploy.** Cloudflare rejects any static file over
  **25 MiB**. The only one the site still uses, `intro-1920.mp4` (33 MiB, the
  Video page hero), now lives in `site/r2-media/` and is served from R2 at
  `https://media.invisioncreative.io`. Pages link to it with `cdn("…")` from
  `src/data/site.ts`.
- **Unused originals archived.** About 2 GB of camera originals that no page
  used (the `Construction Portfolio/` RAW exports, `theclaws.mp4`,
  `introWaudioo_03.mp4`, `RENDER_03.mov`, …) moved to
  `archive/site-media-originals/` (gitignored). The deploy is now about 130 MB.
- **Build guard.** `npm run build` ends with `scripts/check-asset-sizes.mjs`,
  which fails if any file is over 25 MiB or there are more than 20,000 files.
- **Cache headers** in `public/_headers`: hashed CSS/JS and fonts are cached
  for a year, media for 30 days, and HTML revalidates so deploys show up at once.

---

## 1. Create the R2 media bucket

1. Cloudflare dashboard → **R2 Object Storage** → **Create bucket**.
   - Name: `invision-creative-media`
   - Location: Automatic
   (Or from the CLI: `npx wrangler r2 bucket create invision-creative-media`.)
2. Open the bucket → **Settings** → **Custom Domains** → **Connect Domain** →
   `media.invisioncreative.io` → Connect. Cloudflare creates the DNS record.
   - Don't use the `r2.dev` public URL for the live site. It's rate-limited
     and isn't cached.

## 2. Upload the large media

```bash
npx wrangler login          # once, if you aren't logged in
npm run media:upload
```

Check it:

```bash
curl -I https://media.invisioncreative.io/intro-1920.mp4
# expect: HTTP/2 200, content-type: video/mp4
```

**Going forward:** any video or photo over about 20 MB goes in
`site/r2-media/`. Run `npm run media:upload` and link it with
`cdn("name.mp4")`. If you replace a file, give it a new name
(`intro-1920-v2.mp4`), because uploads are cached for a year.

## 3. Real keys and secrets

The site falls back to Cloudflare's test keys, which let any request through.
Replace them before launch:

1. **Turnstile** (spam protection on the contact form): dashboard →
   **Turnstile** → **Add widget**. Hostnames: `invisioncreative.io`,
   `www.invisioncreative.io` and `preview.invisioncreative.io`. Mode: Managed.
   - Put the **site key** in `site/.env.production`:
     `PUBLIC_TURNSTILE_SITE_KEY=<site key>`. It's read at build time and is
     safe to expose.
   - Set the **secret key** on the Worker:
     `npx wrangler secret put TURNSTILE_SECRET_KEY`
2. **SmugMug:** `npx wrangler secret put SMUGMUG_API_KEY`
3. **Contact email:** dashboard → your domain → **Email** → **Email Routing**
   → enable it, then **Destination addresses** → verify
   `invisioncreative.io@gmail.com` (click the link in the email). Leads are sent
   from `website@invisioncreative.io` (`wrangler.jsonc` → `vars`).

## 4. Deploy to the preview and test

```bash
npm run deploy
```

On `https://preview.invisioncreative.io` (you'll pass the Access login), check:

- [ ] Home, Photo, Video, About and Contact load, and the Video page hero video plays
- [ ] `/locations` and each state page load and show their photo
- [ ] The footer shows Locations and the four states; there's no Drone link and no sister-agency card
- [ ] `/services/drone` redirects to `/services/videography`
- [ ] Sending the contact form delivers an email
- [ ] `/robots.txt`, `/sitemap-index.xml` and `/llms.txt` load

## 5. Zone settings (dashboard → invisioncreative.io)

| Where | Setting |
|---|---|
| SSL/TLS → Overview | **Full (strict)** |
| SSL/TLS → Edge Certificates | **Always Use HTTPS**: on · **Minimum TLS**: 1.2 · **Automatic HTTPS Rewrites**: on |
| SSL/TLS → Edge Certificates → HSTS | Turn on **after** launch works over HTTPS: max-age 6 months; include subdomains only if every subdomain is HTTPS |
| Speed → Optimization | **Early Hints**: on · **HTTP/3**: on · **Rocket Loader**: **OFF** (it breaks the site's scripts) |
| Caching → Configuration | **Browser Cache TTL**: *Respect existing headers* |
| Caching → Configuration | **Crawler Hints**: on (tells Bing and others via IndexNow when pages change) |

Don't add a "Cache Everything" rule for the main domain. HTML is meant to
revalidate, and `/api/*` must never be cached.

## 6. Go live on the real domain

1. **DNS check.** Dashboard → **DNS** → Records. If `invisioncreative.io` or
   `www` points somewhere else (the old Netlify site, for example), **delete
   those A/AAAA/CNAME records**. A Worker custom domain can't be added while
   another record holds the name. The site is offline for the minute between
   this step and the deploy.
2. In `site/wrangler.jsonc`, replace `routes` with the **LAUNCH** block that's
   commented underneath it (`invisioncreative.io` and `www.invisioncreative.io`).
3. `npm run deploy`
4. **www → bare domain:** **Rules** → **Redirect Rules** → **Create rule** →
   template **"Redirect from WWW to root"** → status 301, preserve query
   string → Deploy.
5. Decide what happens to `preview.invisioncreative.io`: remove it from the
   routes, or keep it behind Access for testing future changes.
6. If the old site is hosted on Netlify, remove the custom domain there (or
   delete that site) so the same content isn't served in two places.

## 7. Let search engines and AI answer engines in

The site is built to be cited by ChatGPT, Perplexity, Claude and Google AI
Overviews: it has `/llms.txt`, an explicit allow list in `robots.txt`, and
structured data on every page. Cloudflare can quietly block all of that:

1. **Security → Bots** (or **AI Crawl Control**): set AI crawlers to
   **Allow**. Turn **off** "Block AI bots" and **Managed robots.txt**, which
   adds its own disallow rules above ours.
2. **Bot Fight Mode** is fine to leave on, since verified search bots get
   through. If Search Console reports crawl errors, turn it off first.

## 8. After launch — search setup (about an hour, once)

1. **Google Search Console:** add a *Domain* property for
   `invisioncreative.io`. Cloudflare can add the DNS TXT record for you. Then
   **Sitemaps** → submit `https://invisioncreative.io/sitemap-index.xml`.
2. **Bing Webmaster Tools:** **Import from Google Search Console**. Bing's
   index also feeds ChatGPT search and Copilot answers, so this matters for AI
   visibility.
3. **Google Business Profile:** create it as a *service-area business* with
   no public address. Add Washington, Oregon, Idaho and Alaska (or the main
   cities) as service areas. Category: *Photographer* or *Video production
   service*. This is the biggest single factor for "construction photographer
   near me" searches.
4. **Fill in the gaps in `src/data/site.ts`:** `phone`, plus the `social`
   profile URLs. They feed the footer, the structured data (`sameAs`) and
   `/llms.txt`. Use the same business name, email and phone everywhere
   online.
5. **Optional:** Cloudflare **Web Analytics** (cookieless). If you add it,
   update the privacy policy.

---

## Quick reference

| Task | Command |
|---|---|
| Local dev | `npm run dev` |
| Build (with type and asset-size checks) | `npm run build` |
| Deploy | `npm run deploy` |
| Upload large media to R2 | `npm run media:upload` |
| Set a secret | `npx wrangler secret put NAME` |
| Live logs | `npx wrangler tail` |
