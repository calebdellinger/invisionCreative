#!/usr/bin/env node
/**
 * Uploads everything in site/r2-media/ to the R2 media bucket.
 *
 *   npm run media:upload              # upload every file
 *   npm run media:upload -- file.mp4  # upload just these files
 *
 * The bucket is served at https://media.invisioncreative.io (see
 * docs/CLOUDFLARE_LAUNCH.md). Files keep their names, so the site links with
 * cdn("file.mp4") from src/data/site.ts.
 */
import { readdirSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const BUCKET = process.env.R2_MEDIA_BUCKET || "invision-creative-media";
const DIR = resolve(import.meta.dirname, "..", "r2-media");

const TYPES = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
};

const only = process.argv.slice(2);
const files = readdirSync(DIR).filter((f) => f !== "README.md" && statSync(join(DIR, f)).isFile() && (only.length === 0 || only.includes(f)));

if (files.length === 0) {
  console.log(`Nothing to upload in ${DIR}`);
  process.exit(0);
}

let failed = 0;
for (const file of files) {
  const type = TYPES[extname(file).toLowerCase()] ?? "application/octet-stream";
  const mb = (statSync(join(DIR, file)).size / 1024 / 1024).toFixed(1);
  console.log(`→ ${file} (${mb} MB, ${type})`);
  const res = spawnSync(
    "npx",
    [
      "wrangler", "r2", "object", "put", `${BUCKET}/${file}`,
      "--file", join(DIR, file),
      "--content-type", type,
      // Names are versioned by hand (intro-1920-v2.mp4), so cache hard.
      // No spaces: on Windows the args go through the shell unquoted.
      "--cache-control", "public,max-age=31536000,immutable",
      "--remote",
    ],
    { stdio: "inherit", shell: process.platform === "win32" },
  );
  if (res.status !== 0) failed++;
}

if (failed) {
  console.error(`\n${failed} upload(s) failed.`);
  process.exit(1);
}
console.log(`\nUploaded ${files.length} file(s) to r2://${BUCKET}`);
