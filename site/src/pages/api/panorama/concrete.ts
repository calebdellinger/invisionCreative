/**
 * Proxies the concrete 360° image so the viewer loads it same-origin
 * (WebGL textures often fail on cross-domain images without permissive CORS).
 * Streamed straight through (no buffering) and edge-cached for a day.
 */
import type { APIRoute } from "astro";

export const prerender = false;

const PANORAMA_SOURCE =
  "https://photos.smugmug.com/photos/i-3PBT9vr/0/KMbvXRkx3Chsh4kptcpV42Xc6zG9PbdJwnWMjm3mL/5K/i-3PBT9vr-5K.jpg";

export const GET: APIRoute = async ({ cache }) => {
  if (cache.enabled) cache.set({ maxAge: 86_400, swr: 604_800, tags: ["panorama"] });

  const upstream = await fetch(PANORAMA_SOURCE, {
    headers: {
      Accept: "image/jpeg,image/*;q=0.8,*/*;q=0.5",
      "User-Agent": "Mozilla/5.0 (compatible; InvisionCreativeSite/1.0; +https://invisioncreative.io)",
    },
  });
  if (!upstream.ok || !upstream.body) {
    if (cache.enabled) cache.set(false);
    return new Response("Failed to load panorama", { status: 502 });
  }

  const headers = new Headers({
    "Content-Type": upstream.headers.get("content-type") ?? "image/jpeg",
    "Cache-Control": "public, max-age=86400",
  });
  const length = upstream.headers.get("content-length");
  if (length) headers.set("Content-Length", length);

  return new Response(upstream.body, { headers });
};
