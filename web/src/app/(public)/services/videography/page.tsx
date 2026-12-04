import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Arrow, ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Construction Video",
  description:
    "Construction video production: recruiting films, progress timelapses, owner updates, client testimonials and vertical cuts — all from one shoot day.",
};

const FORMATS = [
  {
    slot: "video.fmt.recruiting",
    title: "Company & recruiting films",
    length: "60–120s",
    body: "Show operators and tradespeople the equipment, the culture and the work. The video you send every applicant.",
  },
  {
    slot: "video.fmt.timelapse",
    title: "Progress timelapse",
    length: "30–90s",
    body: "Fixed cameras or repeat drone paths from groundbreak to close-out. Owners love them; so do future clients.",
  },
  {
    slot: "video.fmt.testimonial",
    title: "Client & owner testimonials",
    length: "45–90s",
    body: "Your clients on camera, on the site you built for them. The most persuasive thing you can put in a proposal.",
  },
];

const FAQ = [
  {
    q: "How long is a shoot day?",
    a: "Most projects are a half or full day on site. We plan around your schedule and capture photo, video and drone in the same visit whenever possible.",
  },
  {
    q: "Do you fly drones on active sites?",
    a: "Yes, under FAA Part 107 rules and your site’s safety plan. We coordinate flight windows with your superintendent and avoid flying over working crews.",
  },
  {
    q: "Can we get vertical versions for social?",
    a: "Yes — vertical cuts can be added to any video package. If you want us to post and manage them too, that’s our social add-on.",
  },
  {
    q: "What do we receive?",
    a: "Final edits in the formats you need (horizontal, vertical, square), licensed music, captions, and a set of raw b-roll clips for your own future use.",
  },
];

export default function VideographyPage() {
  return (
    <>
      <PageHero
        eyebrow="Construction video"
        title={
          <>
            Scale, speed
            <br />
            and craft — moving.
          </>
        }
        intro="Video shows what a photo can’t: the size of the operation, the pace of the crew and the people behind the work. One shoot day becomes a library you’ll use for years."
        actions={
          <>
            <ButtonLink href="/contact">Plan a shoot day</ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See the work
            </ButtonLink>
          </>
        }
        media={<MediaFrame slot="video.hero" priority sizes="(max-width: 1280px) 100vw, 1200px" />}
      />

      <Section>
        <SectionHeading
          eyebrow="Formats"
          title="What we make."
          intro="Pick what you need — most shoot days produce two or three of these."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {FORMATS.map((f) => (
            <article key={f.slot}>
              <MediaFrame slot={f.slot} sizes="(max-width: 1024px) 100vw, 33vw" />
              <p className="label mt-5 text-subtle">{f.length}</p>
              <h3 className="mt-2 text-xl font-semibold text-bone">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Vertical / social add-on */}
      <Section className="border-t border-line bg-ink-raised">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="mx-auto w-full max-w-[260px] lg:col-span-4">
            <MediaFrame slot="video.fmt.vertical" sizes="260px" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SectionHeading
              eyebrow="Add-on · Vertical & social"
              title="Cut for the feed, from the same day."
              intro="Add vertical edits to any video package — 15 to 30 second cuts with captions, made for Reels, TikTok, Shorts and LinkedIn. Want us to post them too? Social management is available only as an add-on to a photo or video package."
            />
            <Link href="/services/social-media" className="label mt-8 inline-flex items-center gap-2 text-brand-bright">
              How the social add-on works <Arrow />
            </Link>
          </div>
        </div>
      </Section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
