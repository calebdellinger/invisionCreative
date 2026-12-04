import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { WorkGallery } from "@/components/site/WorkGallery";
import { ConcretePanorama360 } from "@/components/site/ConcretePanorama360";
import { Container, Section } from "@/components/ui/primitives";
import { TRADES, getTrade } from "@/data/trades";
import { listSmugMugAlbumMedia, type SmugMugMedia } from "@/lib/smugmug";

type Props = { params: Promise<{ trade: string }> };

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return TRADES.map((t) => ({ trade: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trade = getTrade((await params).trade);
  if (!trade) return {};
  return {
    title: `${trade.label} — Construction Photo & Video`,
    description: trade.summary,
  };
}

export default async function TradePage({ params }: Props) {
  const trade = getTrade((await params).trade);
  if (!trade) notFound();

  // Fetched on the server: SmugMug credentials never reach the browser.
  let media: SmugMugMedia[] = [];
  let failed = false;
  try {
    media = (await listSmugMugAlbumMedia({ albumKey: trade.albumKey, count: 120, media: "all" })).media;
    // Videos first, then photos
    media.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "video" ? -1 : 1));
  } catch (error) {
    console.error(`Work/${trade.slug}: SmugMug load failed`, error);
    failed = true;
  }

  const index = TRADES.findIndex((t) => t.slug === trade.slug);
  const next = TRADES[(index + 1) % TRADES.length];

  return (
    <>
      <PageHero
        eyebrow={`Work · ${String(index + 1).padStart(2, "0")}`}
        title={trade.label}
        intro={trade.summary}
      />

      {trade.panorama && (
        <Section className="pb-0 sm:pb-0">
          <ConcretePanorama360 panoramaPath={trade.panorama} />
        </Section>
      )}

      <Section>
        {media.length > 0 ? (
          <WorkGallery media={media} />
        ) : (
          <div className="border border-line bg-ink-raised p-10 text-center">
            <p className="text-bone">
              {failed ? "The gallery is temporarily unavailable." : "New photos from this trade are on the way."}
            </p>
            <p className="mt-2 text-sm text-muted">
              Want to see more? <Link href="/contact" className="text-brand-bright underline underline-offset-4">Ask for the full project set.</Link>
            </p>
          </div>
        )}
      </Section>

      <Container className="pb-20">
        <Link href={`/work/${next.slug}`} className="group flex items-baseline justify-between border-t border-line pt-8">
          <span className="label text-subtle">Next trade</span>
          <span className="font-display text-2xl font-bold uppercase text-bone group-hover:text-brand-bright sm:text-4xl">
            {next.label} →
          </span>
        </Link>
      </Container>

      <CtaBand />
    </>
  );
}
