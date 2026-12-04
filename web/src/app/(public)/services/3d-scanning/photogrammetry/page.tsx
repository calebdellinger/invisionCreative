import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink, Faq, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Drone Photogrammetry & Mapping",
  description:
    "Drone mapping for construction: orthomosaics, elevation models, stockpile volumes and 3D meshes delivered in standard formats for your CAD and GIS tools.",
};

/* Edit this list to match exactly what you deliver today. */
const DELIVERABLES = [
  { title: "Orthomosaic map", body: "A single, high-resolution top-down image of the whole site — great for planning and progress.", meta: "GeoTIFF / JPG" },
  { title: "Elevation model", body: "Surface heights across the site for grading, drainage and cut/fill review.", meta: "DSM / DTM" },
  { title: "Stockpile volumes", body: "Measured volumes with a simple report — compare flights to track usage over time.", meta: "PDF / CSV" },
  { title: "3D mesh & point cloud", body: "Textured models and point clouds for your design and BIM tools.", meta: "OBJ / LAS" },
];

const FAQ = [
  {
    q: "How accurate is it?",
    a: "Accuracy depends on how the flight is controlled. We’ll tell you up front what tolerance a given setup achieves, and recommend survey control when a project needs it.",
  },
  {
    q: "How is this different from LiDAR?",
    a: "Photogrammetry builds 3D from photos, so you also get true-colour imagery. LiDAR is better under dense vegetation. For most open construction sites, photogrammetry is the faster, more affordable choice.",
  },
  {
    q: "Can you fly the same site on a schedule?",
    a: "Yes — repeat flights on the same path make before/after comparisons and quantity tracking straightforward.",
  },
];

export default function PhotogrammetryPage() {
  return (
    <>
      <PageHero
        eyebrow="3D scanning · Drone photogrammetry"
        title={
          <>
            Map it.
            <br />
            Measure it.
          </>
        }
        intro="Drone flights turned into maps, elevation models and volumes your estimators and PMs can actually use."
        actions={<ButtonLink href="/contact">Book a flight</ButtonLink>}
        media={<MediaFrame slot="3d.ortho" priority sizes="(max-width: 1280px) 100vw, 1200px" />}
      />

      <Section>
        <SectionHeading eyebrow="Deliverables" title="Files your team can use." />
        <FeatureGrid items={DELIVERABLES} columns={4} />
      </Section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
