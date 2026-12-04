import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { SplatViewer } from "@/components/ui/SplatViewer";
import { ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Gaussian Splatting for Construction",
  description:
    "Photoreal, interactive 3D scans of jobsites and equipment that open in any browser — for remote walkthroughs, owner updates and training.",
};

const STEPS = [
  { title: "Capture", body: "Drone and handheld footage of the area, planned around your crews. Most sites take a few hours." },
  { title: "Process", body: "We train the splat and clean up the scene — trimming noise and setting the starting view." },
  { title: "Share", body: "You get a private link that opens in any browser, plus an embed for your website or proposals." },
];

const USES = [
  { title: "Remote walkthroughs", body: "Owners, lenders and out-of-town stakeholders see the real site without travelling." },
  { title: "Equipment & training", body: "Walk new hires around a machine or a work area before they set foot on site." },
  { title: "Marketing & proposals", body: "Drop an interactive scan into a bid and stand out from the PDF pile." },
];

const FAQ = [
  {
    q: "What is Gaussian splatting?",
    a: "A newer 3D capture technique that reconstructs a scene from photos and video as millions of tiny, coloured points. The result looks like real footage but you can move around in it freely.",
  },
  {
    q: "Can we take measurements from a splat?",
    a: "Splats are built for seeing, not surveying. If you need measurements or CAD files, pair it with drone photogrammetry from the same visit.",
  },
  {
    q: "Does it work on phones?",
    a: "Yes, modern phones and tablets can open our scans in the browser. Very large scenes are optimized so they load smoothly.",
  },
];

export default function GaussianSplattingPage() {
  return (
    <>
      <PageHero
        eyebrow="3D scanning · Gaussian splatting"
        title={
          <>
            Walk it from
            <br />
            anywhere.
          </>
        }
        intro="Photoreal 3D scenes of your jobsite or equipment that anyone can orbit and explore in a web browser."
        actions={<ButtonLink href="/contact">Book a scan</ButtonLink>}
        media={<SplatViewer />}
      />

      <Section>
        <SectionHeading eyebrow="How it works" title="Capture, process, share." />
        <FeatureGrid items={STEPS} />
      </Section>

      <Section className="border-t border-line bg-ink-raised">
        <SectionHeading eyebrow="Where it helps" title="Built for people who can’t be on site." />
        <FeatureGrid items={USES} />
      </Section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
