import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { WorkGallery } from "@/components/site/WorkGallery";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { PORTFOLIO_ALBUM_KEY, TRADES } from "@/data/trades";
import { listSmugMugAlbumMedia, type SmugMugMedia } from "@/lib/smugmug";

export const metadata: Metadata = {
  title: "Work",
  description: "Construction photography, video and drone work across dirt work, concrete, demolition and roofing projects.",
};

export const revalidate = 3600;

async function loadLatest(): Promise<SmugMugMedia[]> {
  const results = await Promise.allSettled(
    TRADES.map((t) => listSmugMugAlbumMedia({ albumKey: t.albumKey, count: 9, media: "photos" })),
  );
  const media = results.flatMap((r) => (r.status === "fulfilled" ? r.value.media : []));
  if (results.some((r) => r.status === "rejected")) {
    console.error("Work page: one or more SmugMug albums failed to load");
  }
  // Deterministic order (newest first) — random shuffles cause hydration mismatches.
  return media.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? "")).slice(0, 24);
}

async function loadPortfolio(): Promise<SmugMugMedia[]> {
  try {
    const { media } = await listSmugMugAlbumMedia({ albumKey: PORTFOLIO_ALBUM_KEY, count: 60, media: "photos", revalidateSeconds: 3600 });
    return media;
  } catch (err) {
    console.error("Work page: portfolio album failed to load", err);
    return [];
  }
}

export default async function WorkPage() {
  const [portfolio, latest] = await Promise.all([loadPortfolio(), loadLatest()]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            The work,
            <br />
            by trade.
          </>
        }
        intro="Real projects, real crews. Pick a trade to see the full set of photos, video and aerials."
      />

      {portfolio.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Selected work" title="Best of the job site." />
          <div className="mt-14">
            <WorkGallery media={portfolio} />
          </div>
        </Section>
      )}

      <Section className={portfolio.length > 0 ? "border-t border-line" : undefined}>
        <div className="grid gap-6 sm:grid-cols-2">
          {TRADES.map((t, i) => (
            <Link key={t.slug} href={`/work/${t.slug}`} className="group block">
              <div className="overflow-hidden">
                <div className="transition-transform duration-700 group-hover:scale-[1.02]">
                  <MediaFrame slot={`work.cover.${t.slug}`} sizes="(max-width: 640px) 100vw, 50vw" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-2xl font-bold uppercase text-bone">
                  <span className="label mr-3 align-middle text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  {t.label}
                </h2>
                <span className="label text-subtle group-hover:text-brand-bright">View →</span>
              </div>
              <p className="mt-1 text-sm text-muted">{t.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {latest.length > 0 && (
        <Section className="border-t border-line">
          <SectionHeading eyebrow="Latest" title="Fresh off the job." />
          <div className="mt-14">
            <WorkGallery media={latest} />
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
