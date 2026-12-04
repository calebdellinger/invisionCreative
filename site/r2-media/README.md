# r2-media

Media too big for Cloudflare static assets (over 25 MiB per file) lives here
and is uploaded to the R2 bucket `invision-creative-media`, served at
`https://media.invisioncreative.io`.

- Files here are **not** deployed with the site and are gitignored.
- Upload: `npm run media:upload` (or `npm run media:upload -- intro-1920.mp4`).
- Link from a page with `cdn("intro-1920.mp4")` from `src/data/site.ts`.
- Replacing a file? Give it a new name (`intro-1920-v2.mp4`). Uploads are
  cached for a year, so the old name keeps serving the old file.

Currently used:

| File | Used on |
|---|---|
| `intro-1920.mp4` | `/services/videography` hero + reel |
