import { MediaFrame } from "@/components/ui/MediaFrame";
import { SlotNote } from "@/components/ui/SlotNote";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";

export function CtaBand({
  title = "Let’s walk your site.",
  body = "Tell us about the project and the phase you’re in. We’ll come back with a shot list and a quote — usually within one business day.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="theme-dark relative isolate overflow-hidden border-t border-line bg-ink">
      <div className="absolute inset-0 -z-10">
        <MediaFrame slot="home.cta" fill bare sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      </div>
      <SlotNote slot="home.cta" className="absolute right-5 top-6 hidden sm:right-8 md:block lg:right-12" />
      <Container className="py-28 sm:py-36">
        <Eyebrow>Start a project</Eyebrow>
        <h2 className="font-display mt-6 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-extrabold uppercase leading-[0.9] text-bone">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{body}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/contact">Book a site visit</ButtonLink>
          <ButtonLink href="/work" variant="ghost">
            See the work
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
