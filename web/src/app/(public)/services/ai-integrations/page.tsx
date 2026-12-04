import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "AI for Construction Media",
  description:
    "Practical AI for contractors: searchable photo archives, auto-drafted daily logs and progress reports, and scan-based quantity checks — built on your own jobsite media.",
};

const USE_CASES = [
  {
    title: "Searchable project archive",
    body: "Every photo and clip auto-tagged by project, phase, trade and equipment. Find “east footing, March” in seconds instead of scrolling a hard drive.",
    meta: "Photos & video",
  },
  {
    title: "Draft daily logs & owner updates",
    body: "Site photos and short voice notes turned into a drafted daily log or weekly owner update. Your PM reviews and sends — no blank page.",
    meta: "Reporting",
  },
  {
    title: "Progress & quantity checks",
    body: "Compare drone scans over time to track earthwork, stockpiles and placed material, with a plain-language summary of what changed.",
    meta: "Drone & 3D",
  },
];

const PRINCIPLES = [
  { title: "Your data stays yours", body: "Private storage, no training third-party models on your files, and you can export everything." },
  { title: "Fits your tools", body: "Outputs land where your team already works — email, shared drives or your project-management software." },
  { title: "Small first", body: "We start with one workflow, prove it on a live project, then expand. No platform migration." },
];

const FAQ = [
  {
    q: "Do we need to replace our software?",
    a: "No. We build on top of what you already use and deliver outputs to it. Start with one workflow on one project.",
  },
  {
    q: "Is this only for large GCs?",
    a: "No — the archive and reporting workflows are most valuable to small and mid-sized contractors who don’t have a marketing or document-control team.",
  },
  {
    q: "What does it cost?",
    a: "It depends on the workflow and volume. We scope a pilot on one project first so you can see the value before committing.",
  },
];

export default function AiIntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI integrations"
        title={
          <>
            Put your site
            <br />
            media to work.
          </>
        }
        intro="You already have thousands of jobsite photos. AI can make them searchable, turn them into reports and track progress from scans — without changing how your crews work."
        actions={<ButtonLink href="/contact">Scope a pilot</ButtonLink>}
        media={<MediaFrame slot="ai.hero" sizes="(max-width: 1280px) 100vw, 1200px" />}
      />

      <Section>
        <SectionHeading
          eyebrow="What we build"
          title="Three workflows that pay off."
          intro="Each one starts from media we capture for you — or the photos you already have."
        />
        <FeatureGrid items={USE_CASES} />
      </Section>

      <Section className="border-t border-line bg-ink-raised">
        <SectionHeading eyebrow="How we work" title="Practical, private, small first." />
        <FeatureGrid items={PRINCIPLES} />
      </Section>

      <Faq items={FAQ} />
      <CtaBand title="Start with one workflow." body="Tell us where your team loses the most time to photos, logs or reports. We’ll suggest a pilot that fits one live project." />
    </>
  );
}
