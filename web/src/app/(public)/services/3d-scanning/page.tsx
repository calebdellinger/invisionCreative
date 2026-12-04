import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SplatViewer } from "@/components/ui/SplatViewer";
import { Arrow, ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Drone & 3D Scanning for Construction",
  description:
    "Drone mapping, photogrammetry and Gaussian splatting for construction: orthomosaics, stockpile volumes and interactive 3D walkthroughs of your jobsite.",
};

const METHODS = [
  {
    href: "/services/3d-scanning/gaussian-splatting",
    name: "Gaussian splatting",
    tag: "See it",
    body: "Photoreal, interactive 3D you can orbit in a browser. Best for owner updates, remote walkthroughs, training and marketing.",
    best: ["Remote site walkthroughs", "Owner & investor updates", "Equipment and training content"],
  },
  {
    href: "/services/3d-scanning/photogrammetry",
    name: "Drone photogrammetry",
    tag: "Measure it",
    body: "Orthomosaics, elevation models and meshes built from overlapping drone photos. Best when you need maps, volumes and files for your CAD tools.",
    best: ["Stockpile & cut/fill volumes", "Site plans and as-builts", "Progress comparisons over time"],
  },
];

const USES = [
  { title: "Progress without a site visit", body: "A fresh scan each phase lets owners and PMs see exactly where the job stands." },
  { title: "Volumes & quantities", body: "Measure stockpiles and earthwork from drone data instead of estimating by eye." },
  { title: "Pre-con & as-built records", body: "Capture existing conditions before work starts and the finished state at close-out." },
];

const FAQ = [
  {
    q: "Which method do we need?",
    a: "If you need to measure — volumes, distances, files for CAD — choose photogrammetry. If you need people to understand the site visually and remotely, choose splatting. Many projects use both from the same flight.",
  },
  {
    q: "Do viewers need special software?",
    a: "No. Splats open in a normal web browser on desktop or phone, and we deliver maps and models in standard formats your team already uses.",
  },
  {
    q: "How often should we scan?",
    a: "Monthly or at each major phase works for most projects. Earthwork-heavy jobs often scan more often to track quantities.",
  },
];

export default function ThreeDScanningPage() {
  return (
    <>
      <PageHero
        eyebrow="Drone & 3D scanning"
        title={
          <>
            Your site,
            <br />
            in 3D.
          </>
        }
        intro="Capture the jobsite once and let everyone walk it, measure it and compare it — from anywhere. Try the live scan below; it’s a real excavator, not a rendering."
        actions={<ButtonLink href="/contact">Book a scan</ButtonLink>}
        media={<SplatViewer />}
      />

      <Section>
        <SectionHeading eyebrow="Two methods" title="See it, or measure it." />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {METHODS.map((m) => (
            <Link key={m.href} href={m.href} className="group flex flex-col border border-line bg-ink-raised p-8 transition-colors hover:border-brand/60">
              <p className="label text-brand-bright">{m.tag}</p>
              <h3 className="font-display mt-4 text-3xl font-extrabold uppercase text-bone">{m.name}</h3>
              <p className="mt-4 leading-relaxed text-muted">{m.body}</p>
              <ul className="mt-6 space-y-2 text-sm text-bone">
                {m.best.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="label mt-8 inline-flex items-center gap-2 text-brand-bright">
                Learn more <Arrow className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="What contractors use it for" title="Fewer trips. Better numbers." />
          </div>
          <div className="lg:col-span-7">
            <MediaFrame slot="3d.ortho" sizes="(max-width: 1024px) 100vw, 58vw" />
          </div>
        </div>
        <FeatureGrid items={USES} />
      </Section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
