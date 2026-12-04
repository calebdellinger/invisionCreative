import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { myStoryBlocks } from "@/data/myStory";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Invision Creative — a photographer who grew up outdoors and now documents the people who build things.",
};

export default function AboutPage() {
  const chapters = myStoryBlocks.filter((b) => b.kind === "split");

  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Behind
            <br />
            the lens.
          </>
        }
      />

      <Section className="pt-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <MediaFrame slot="about.portrait" priority sizes="(max-width: 1024px) 100vw, 40vw" className="grayscale" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              eyebrow="Why construction"
              title="I photograph people who build things."
              intro="I grew up working outside — landscaping summers paid for my first camera. Today Invision Creative documents the crews, machines and projects that shape our region, and builds the tools that put that media to work."
            />
          </div>
        </div>
      </Section>

      <Section className="border-t border-line">
        <ol className="space-y-24">
          {chapters.map((block, i) =>
            block.kind === "split" ? (
              <li key={block.title} className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-6 ${block.imageSide === "right" ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <div className="relative overflow-hidden border border-line bg-ink-raised" style={{ aspectRatio: `${block.width} / ${block.height}`, maxHeight: "34rem" }}>
                    <Image src={block.image.src} alt={block.image.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${block.imageSide === "right" ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <p className="label text-subtle">Chapter {String(i + 1).padStart(2, "0")}</p>
                  <h2 className="font-display mt-4 text-3xl font-bold uppercase text-bone">{block.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{block.body}</p>
                </div>
              </li>
            ) : null,
          )}
        </ol>
      </Section>

      <CtaBand title="Let’s build something worth showing." />
    </>
  );
}
