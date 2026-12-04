import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { TRADES } from "@/data/trades";

const ROUTES = [
  "",
  "/work",
  "/services",
  "/services/photography",
  "/services/videography",
  "/services/3d-scanning",
  "/services/3d-scanning/gaussian-splatting",
  "/services/3d-scanning/photogrammetry",
  "/services/ai-integrations",
  "/services/social-media",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...ROUTES, ...TRADES.map((t) => `/work/${t.slug}`)].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
