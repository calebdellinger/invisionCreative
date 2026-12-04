import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Arrow, ButtonLink, Section, SectionHeading } from "@/components/ui/primitives";
import { SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Construction photography, video, drone & 3D scanning and AI integrations — booked together, shot in one visit, delivered to one portal.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Built for the
            <br />
            jobsite.
          </>
        }
        intro="Four services that work better together. Book one, or plan a shoot day that covers your bids, recruiting and owner updates in a single visit."
        actions={<ButtonLink href="/contact">Book a site visit</ButtonLink>}
      />

      <Section>
        <div className="space-y-24">
          {SERVICES.map((s, i) => (
            <article key={s.slug} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div className={`mx-auto w-full max-w-md ${i % 2 ? "lg:order-last" : ""}`}>
                <MediaFrame slot={s.mediaSlot} sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <div>
                <p className="label text-subtle">
                  {String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                </p>
                <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.25rem)] font-extrabold uppercase leading-[0.95] text-bone">
                  {s.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{s.blurb}</p>
                <ButtonLink href={s.href} variant="ghost" className="mt-8">
                  Explore {s.title.toLowerCase()} <Arrow />
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Social: add-on only */}
      <Section className="border-t border-line bg-ink-raised">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Add-on · Social media"
              title="Social, only with a shoot."
              intro="Yes, we handle social — posting, captions and vertical edits — but only bundled with a photo or video package. We don’t sell standalone social management. The feed is only as good as the footage behind it, so we start there."
            />
            <ul className="mt-8 grid gap-3 text-bone sm:grid-cols-2">
              {["Vertical cuts from every shoot", "Captions written for your trade", "Scheduled posting", "Monthly recap of what worked"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/services/social-media" className="label mt-8 inline-flex items-center gap-2 text-brand-bright">
              How the add-on works <Arrow />
            </Link>
          </div>
          <div className="mx-auto w-full max-w-[280px] lg:col-span-5">
            <MediaFrame slot="services.social" sizes="280px" />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
