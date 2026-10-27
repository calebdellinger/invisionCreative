// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://invisioncreative.io",

  // Clean URLs with no trailing slash (/about, not /about/): pages build as
  // about.html, which Cloudflare serves at /about without a redirect hop.
  trailingSlash: "never",
  build: { format: "file" },

  // Pages are pre-built to static HTML by default. Only routes that opt out
  // with `export const prerender = false` run in the Worker (work galleries,
  // the contact endpoint, the panorama proxy).
  adapter: cloudflare({
    // Photos come from SmugMug at the sizes we need, so no Cloudflare Images.
    imageService: "passthrough",
  }),

  // No logins on this site — skip the KV session binding entirely.
  session: false,

  // Edge cache for on-demand pages (the hourly SmugMug refresh).
  cache: {
    provider: cacheCloudflare(),
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes("/contact/thanks") && !page.includes("/contact/error"),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
