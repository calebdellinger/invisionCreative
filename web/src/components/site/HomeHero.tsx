import { SlotNote } from "@/components/ui/SlotNote";
import { SITE } from "@/data/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink, Arrow } from "@/components/ui/primitives";

const PHASES = ["Groundbreak", "Foundation", "Structure", "Envelope", "Close-out"];

/**
 * Full-bleed video hero with a build-phase ruler — the idea being that we
 * document a project from the first bucket of dirt to the final walkthrough.
 */
export function HomeHero() {
  const [lineOne, lineTwo] = SITE.heroHeadline;

  return (
    <section className="theme-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-label="Introduction">
      {/* Background video */}
      <div className="absolute inset-0 -z-20">
        <MediaFrame slot="home.hero" fill bare priority sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      {/* Survey grid lines */}
      <div className="pointer-events-none absolute inset-0 -z-10 mx-auto grid max-w-7xl grid-cols-4 px-5 sm:px-8 lg:px-12" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-l border-white/[0.05] last:border-r" />
        ))}
      </div>

      {/* Slot note while the hero video is missing */}
      <SlotNote slot="home.hero" className="absolute right-5 top-[calc(var(--header-height)+1rem)] hidden sm:right-8 sm:block lg:right-12" />

      {/* Station marker (desktop) */}
      <p className="label absolute right-6 top-1/2 hidden origin-right -translate-y-1/2 rotate-90 text-[10px] text-subtle xl:block" aria-hidden>
        STA 0+00 — Every phase, on record
      </p>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-10 pt-[calc(var(--header-height)+5rem)] sm:px-8 lg:px-12">
        <p className="label rise flex flex-wrap items-center gap-x-3 gap-y-1 text-bone/80">
          <span className="inline-block h-2 w-2 rounded-full bg-brand" aria-hidden />
          Construction photo · Video · Drone &amp; 3D · AI
        </p>

        <h1 className="font-display rise rise-1 mt-6 text-[clamp(3.2rem,11vw,11.5rem)] font-extrabold uppercase leading-[0.82] text-bone">
          <span className="block">{lineOne}</span>
          <span className="block">
            {lineTwo.replace(/\.$/, "")}
            <span className="text-brand">.</span>
          </span>
        </h1>

        <div className="rise rise-2 mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-bone/85 md:col-span-7 md:text-xl">
            Photo, video, drone and 3D capture for construction companies — and the AI that puts it to work.
            One site visit, everything you need to win the next bid.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <ButtonLink href="/contact">
              Book a site visit <Arrow />
            </ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See the work
            </ButtonLink>
          </div>
        </div>

        {/* Build-phase ruler */}
        <div className="rise rise-3 mt-14" aria-hidden>
          <div className="relative h-px w-full bg-white/15">
            <div className="phase-progress absolute inset-y-0 left-0 w-full bg-brand" />
          </div>
          <ol className="mt-3 grid grid-cols-5">
            {PHASES.map((p, i) => (
              <li key={p} className="relative">
                <span className="absolute -top-[17px] left-0 h-2.5 w-px bg-white/40" />
                <span className="label hidden text-[10px] text-subtle sm:inline">
                  {String(i + 1).padStart(2, "0")} {p}
                </span>
                <span className="label text-[10px] text-subtle sm:hidden">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
