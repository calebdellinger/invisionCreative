/**
 * SmugMug album reader for the public portfolio.
 *
 * - Runs only on the server (Worker). The API key never reaches the browser.
 * - Public albums only need the API key — no OAuth signing.
 * - ONE request per album: image sizes (and video URLs when needed) are
 *   pulled in with `_expand`, so there are no per-photo follow-up calls.
 *   That keeps us well under the Workers Free limit of 50 subrequests.
 * - Photos are served straight from SmugMug's CDN at ready-made sizes via
 *   `srcset`, so no image-resizing service is needed.
 */
import { env } from "cloudflare:workers";

const API_BASE = "https://api.smugmug.com";

export type SmugMugMedia = {
  id: string;
  kind: "photo" | "video";
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  createdAt?: string;
  /** Default image URL (also the video poster). */
  src?: string;
  /** Responsive candidates, e.g. "url 960w, url 1366w". */
  srcset?: string;
  videoUrl?: string;
  pageUrl?: string;
};

type UriRef = { Uri?: string } | string | undefined;

type AlbumImage = {
  ImageKey?: string;
  Title?: string;
  Caption?: string;
  AltDescription?: string;
  FileName?: string;
  DateTimeOriginal?: string;
  OriginalWidth?: number;
  OriginalHeight?: number;
  IsVideo?: boolean;
  WebUri?: string;
  Uris?: { ImageSizeDetails?: UriRef; LargestVideo?: UriRef };
};

type SizeEntry = { Url?: string; Width?: number; Height?: number };

type SizeDetails = {
  ImageSizeDetails?: Record<string, unknown> & { UsableSizes?: string[] };
};

type LargestVideo = { LargestVideo?: { Url?: string; Width?: number; Height?: number } };

type AlbumImagesResponse = {
  Response?: { AlbumImage?: AlbumImage[] };
  Expansions?: Record<string, unknown>;
  Message?: string;
};

/** Sizes used for srcset, smallest first (SmugMug long-edge ≈ 960 → 3840px). */
const SRCSET_SIZES = ["ImageSizeX2Large", "ImageSizeX3Large", "ImageSizeX4Large", "ImageSizeX5Large", "ImageSize4K"];
/** Default `src` for browsers without srcset support. */
const DEFAULT_SIZE = "ImageSizeX4Large";

/** SmugMug sometimes leaves a literal "default" caption — treat it as empty. */
const JUNK_TEXT = new Set(["default", "untitled"]);

const clean = (s?: string) => {
  const t = (s ?? "").trim();
  return JUNK_TEXT.has(t.toLowerCase()) ? "" : t;
};

function uriOf(ref: UriRef): string | undefined {
  if (!ref) return undefined;
  return typeof ref === "string" ? ref : ref.Uri;
}

function expansion<T>(expansions: Record<string, unknown> | undefined, ref: UriRef): T | undefined {
  const uri = uriOf(ref);
  if (!uri || !expansions) return undefined;
  if (uri in expansions) return expansions[uri] as T;
  // Keys can carry extra query params (e.g. "?_shorturis=").
  const key = Object.keys(expansions).find((k) => k.split("?")[0] === uri.split("?")[0]);
  return key ? (expansions[key] as T) : undefined;
}

function toMedia(item: AlbumImage, expansions?: Record<string, unknown>): SmugMugMedia | null {
  const id = item.ImageKey;
  if (!id) return null;
  const kind = item.IsVideo ? "video" : "photo";

  const details = expansion<SizeDetails>(expansions, item.Uris?.ImageSizeDetails)?.ImageSizeDetails;
  const usable = new Set(details?.UsableSizes ?? []);
  const size = (name: string) => (usable.has(name) ? (details?.[name] as SizeEntry | undefined) : undefined);

  const candidates = SRCSET_SIZES.map(size).filter((s): s is SizeEntry => Boolean(s?.Url && s.Width));
  const largest = candidates.at(-1);
  const fallback = size(DEFAULT_SIZE) ?? largest;

  const video =
    kind === "video" ? expansion<LargestVideo>(expansions, item.Uris?.LargestVideo)?.LargestVideo : undefined;

  const width = largest?.Width ?? video?.Width ?? item.OriginalWidth ?? 1600;
  const height = largest?.Height ?? video?.Height ?? item.OriginalHeight ?? 1067;

  const title = clean(item.Title);
  const caption = clean(item.Caption);

  return {
    id,
    kind,
    title,
    caption,
    alt: clean(item.AltDescription) || title || caption || "Construction project by Invision Creative",
    width,
    height,
    createdAt: item.DateTimeOriginal,
    src: fallback?.Url,
    srcset: candidates.length ? candidates.map((c) => `${c.Url} ${c.Width}w`).join(", ") : undefined,
    videoUrl: video?.Url,
    pageUrl: item.WebUri,
  };
}

export type ListAlbumOptions = {
  albumKey: string;
  count?: number;
  media?: "all" | "photos" | "videos";
};

/** Lists an album's media in the album's own sort order. */
export async function listAlbumMedia({ albumKey, count = 100, media = "all" }: ListAlbumOptions): Promise<SmugMugMedia[]> {
  if (!/^[A-Za-z0-9]+$/.test(albumKey)) throw new Error(`Invalid SmugMug album key: ${albumKey}`);

  const apiKey = (env as { SMUGMUG_API_KEY?: string }).SMUGMUG_API_KEY;
  if (!apiKey) throw new Error("SMUGMUG_API_KEY is not set (wrangler secret / .dev.vars)");

  const expand = media === "photos" ? ["ImageSizeDetails"] : ["ImageSizeDetails", "LargestVideo"];

  const url = new URL(`${API_BASE}/api/v2/album/${albumKey}!images`);
  url.searchParams.set("APIKey", apiKey);
  url.searchParams.set("count", String(count));
  url.searchParams.set("_expand", expand.join(","));
  url.searchParams.set("_filteruri", expand.join(","));
  url.searchParams.set(
    "_filter",
    "ImageKey,Title,Caption,AltDescription,FileName,DateTimeOriginal,OriginalWidth,OriginalHeight,IsVideo,WebUri",
  );

  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`SmugMug album ${albumKey} failed (${res.status})`);
  }

  const data = (await res.json()) as AlbumImagesResponse;
  const items = data.Response?.AlbumImage ?? [];

  return items
    .filter((i) => (media === "photos" ? !i.IsVideo : media === "videos" ? i.IsVideo : true))
    .map((i) => toMedia(i, data.Expansions))
    .filter((m): m is SmugMugMedia => Boolean(m && (m.src || m.videoUrl)));
}
