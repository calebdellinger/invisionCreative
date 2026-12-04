import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Construction Photography",
  description:
    "Construction photography for contractors: progress sets, crew and equipment photos, aerials and finished-project portfolios for bids, recruiting and owner updates.",
};

const SETS = [
  { title: "Progress sets", body: "Repeatable angles at each phase, dated and organized — for owner updates, draws and closeout.", meta: "Recurring" },
  { title: "Crew & culture", body: "Natural portraits and action shots of your people. The images that make recruiting posts work.", meta: "Recruiting" },
  { title: "Equipment & fleet", body: "Machines shot like the investment they are — for your site, trailers, trucks and trade shows.", meta: "Brand" },
  { title: "Aerials", body: "Licensed drone stills showing scale, layout and access — the single most-used image in a bid.", meta: "Drone" },
  { title: "Finished work", body: "Clean, client-ready portfolio images of completed projects, ready for proposals and awards.", meta: "Portfolio" },
  { title: "Detail & craft", body: "Rebar, forms, finishes, connections — close-ups that prove quality to people who know what to look for.", meta: "Proof" },
];

const FAQ = [
  {
    q: "How many photos do we get from a shoot?",
    a: "A typical half-day produces 40–80 finished, colour-graded images. We agree the shot list up front, so you get the coverage you need rather than a dump of near-duplicates.",
  },
  {
    q: "Can you work around our crews and safety plan?",
    a: "Yes. We schedule around your crews, attend your site orientation and wear the PPE your site requires. We shoot the work as it happens — we never ask crews to stop for us.",
  },
  {
    q: "Who owns the photos?",
    a: "You receive a broad commercial licence to use the images for marketing, proposals, recruiting and internal records. Details are in your quote.",
  },
  {
    q: "How fast is delivery?",
    a: "Standard turnaround is about a week. Rush delivery is available when you need images for a bid deadline.",
  },
  {
    q: "Do you shoot recurring progress?",
    a: "Yes — monthly or per-phase visits from the same positions, so every set lines up for before/after comparisons and owner reports.",
  },
];

const GRID = [
  "photo.grid.progress",
  "photo.grid.crew",
  "photo.grid.detail",
  "photo.grid.equipment",
  "photo.grid.aerial",
  "photo.grid.finished",
];

export default function PhotographyPage() {
  return (
    <>
      <PageHero
        eyebrow="Construction photography"
        title={
          <>
            Photos that
            <br />
            win bids.
          </>
        }
        intro="Real photos of your real work beat renderings and stock every time. We capture progress, people, equipment and finished projects — graded consistently, delivered fast."
        actions={
          <>
            <ButtonLink href="/contact">Book a shoot</ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See the work
            </ButtonLink>
          </>
        }
        media={<MediaFrame slot="photo.hero" priority sizes="(max-width: 1280px) 100vw, 1200px" />}
      />

      <Section>
        <SectionHeading
          eyebrow="What we shoot"
          title="Six sets, one visit."
          intro="Most clients book a combination. We build the shot list around where the images will be used."
        />
        <FeatureGrid items={SETS} />
      </Section>

      <Section className="border-t border-line">
        <SectionHeading eyebrow="Gallery" title="On every phase." />
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {GRID.map((slot) => (
            <div key={slot} className="mb-4 break-inside-avoid">
              <MediaFrame slot={slot} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            </div>
          ))}
        </div>
      </Section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
