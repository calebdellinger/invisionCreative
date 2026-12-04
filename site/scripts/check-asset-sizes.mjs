#!/usr/bin/env node
/**
 * Post-build guard: Cloudflare Workers static assets reject any file over
 * 25 MiB, and a deploy is capped at 20,000 files on the free plan. Fail the
 * build here with a clear message instead of halfway through `wrangler deploy`.
 * Move anything flagged to site/r2-media/ and link it with cdn() — see
 * docs/CLOUDFLARE_LAUNCH.md.
 */
import { readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const DIST = resolve(import.meta.dirname, "..", "dist");
const MAX_FILE = 25 * 1024 * 1024;
const MAX_FILES = 20_000;
const WARN_FILE = 15 * 1024 * 1024;

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else files.push({ path: relative(DIST, p).replaceAll("\\", "/"), size: st.size });
  }
})(DIST);

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
const tooBig = files.filter((f) => f.size > MAX_FILE);
const heavy = files.filter((f) => f.size > WARN_FILE && f.size <= MAX_FILE);
const total = files.reduce((n, f) => n + f.size, 0);

console.log(`\nAsset check: ${files.length} files, ${mb(total)} total in dist/`);
for (const f of heavy) console.warn(`  ⚠ heavy (consider R2 or re-encoding): ${f.path} — ${mb(f.size)}`);

if (tooBig.length || files.length > MAX_FILES) {
  for (const f of tooBig) console.error(`  ✖ over 25 MiB: ${f.path} — ${mb(f.size)}`);
  if (files.length > MAX_FILES) console.error(`  ✖ ${files.length} files — over the ${MAX_FILES}-file limit`);
  console.error("\nMove these to site/r2-media/ and link them with cdn() (src/data/site.ts).");
  process.exit(1);
}
console.log("  ✓ every file is under Cloudflare's 25 MiB limit");
