import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Social Media Add-On",
  description:
    "Social media for construction companies — offered only as an add-on to a photo or video package. Vertical edits, captions and posting built from your own footage.",
};

const INCLUDED = [
  { title: "Vertical edits", body: "15–30s cuts from your shoot, captioned and formatted for Reels, TikTok, Shorts and LinkedIn." },
  { title: "Captions in your voice", body: "Written for your trade and your audience — owners, GCs or future hires — not generic hashtags." },
  { title: "Scheduled posting", body: "We post on a set rhythm across the platforms that matter for your business." },
  { title: "Monthly recap", body: "What went out, what performed and what we’ll shoot next to keep the feed fed." },
];

const FAQ = [
  {
    q: "Can we hire you for social media only?",
    a: "No. Social is only offered alongside a photo or video package. Without fresh, real footage from your sites, posting becomes stock photos and filler — and that doesn’t help a contractor win work or hire people.",
  },
  {
    q: "Which platforms do you cover?",
    a: "Usually Instagram, Facebook and LinkedIn, plus TikTok or YouTube Shorts where it fits your audience. We’ll recommend two or three rather than spreading thin.",
  },
  {
    q: "Do you run ads?",
    a: "Paid campaigns are handled by our sister agency, Invision Marketing, using the content we produce.",
  },
];

export default function SocialMediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Add-on · Social media"
        title={
          <>
            Social — only
            <br />
            with a shoot.
          </>
        }
        intro="We handle social for construction companies, but only as an add-on to a photo or video package. Your feed is only as good as the footage behind it, so the shoot always comes first."
        actions={<ButtonLink href="/contact">Ask about a package</ButtonLink>}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <SectionHeading eyebrow="What’s included" title="Built from your footage." />
            <FeatureGrid items={INCLUDED} columns={2} />
          </div>
          <div className="mx-auto w-full max-w-[280px] lg:col-span-4 lg:mt-24">
            <MediaFrame slot="services.social" sizes="280px" />
          </div>
        </div>
      </Section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
