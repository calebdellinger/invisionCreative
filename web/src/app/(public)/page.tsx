import Link from "next/link";
import { HomeHero } from "@/components/site/HomeHero";
import { CtaBand } from "@/components/site/CtaBand";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SplatViewer } from "@/components/ui/SplatViewer";
import { Arrow, ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PROCESS, SERVICES, SITE, USE_CASES } from "@/data/site";
import { TRADES } from "@/data/trades";

const FEATURED = ["dirt-work", "concrete", "roofing"];

const SHOOT_DAY_DELIVERABLES = [
  { item: "40–80 graded project photos", note: "Progress, crews, equipment, details" },
  { item: "60–90s project or recruiting film", note: "Horizontal, licensed music" },
  { item: "Aerial set + orthomosaic", note: "Site layout from above" },
  { item: "Interactive 3D scan", note: "Optional — shareable link" },
  { item: "Vertical cuts for social", note: "Add-on to any photo or video package" },
];

export default function Home() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    description: SITE.description,
    areaServed: SITE.region,
    knowsAbout: ["Construction photography", "Construction video", "Drone mapping", "3D scanning", "Gaussian splatting"],
  };

  return (
    <>
      <HomeHero />

      {/* Use cases — what contractors actually buy media for */}
      <section className="border-y border-line bg-ink-raised">
        <Container>
          <ul className="grid divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-5">
            {USE_CASES.map((u, i) => (
              <li key={u.title} className="border-b border-line py-8 sm:px-6 sm:first:pl-0 lg:border-b-0">
                <p className="label text-subtle">{String(i + 1).padStart(2, "0")}</p>
                <p className="font-display mt-3 text-lg font-bold uppercase text-bone">{u.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{u.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <Section>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we capture"
            title={<>Four tools. One site visit.</>}
            intro="Photo, video, drone and 3D are usually four vendors and four invoices. We bring them in one truck and deliver them to one portal."
          />
          <ButtonLink href="/services" variant="ghost" className="shrink-0">
            All services <Arrow />
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} href={s.href} className="group flex flex-col bg-ink">
              <div className="overflow-hidden">
                <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                  <MediaFrame slot={s.mediaSlot} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="label text-subtle">
                  {String(i + 1).padStart(2, "0")} · {s.short}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold uppercase text-bone">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.blurb}</p>
                <span className="label mt-6 inline-flex items-center gap-2 text-brand-bright">
                  Learn more <Arrow className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured work */}
      <Section className="border-t border-line">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Recent work" title="On site, on record." />
          <ButtonLink href="/work" variant="ghost" className="shrink-0">
            Full portfolio <Arrow />
          </ButtonLink>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {FEATURED.map((slug, i) => {
            const trade = TRADES.find((t) => t.slug === slug)!;
            return (
              <Link key={slug} href={`/work/${slug}`} className={`group block ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}>
                <div className="overflow-hidden">
                  <div className="transition-transform duration-700 group-hover:scale-[1.02]">
                    <MediaFrame slot={`home.work.${slug}`} sizes="(max-width: 1024px) 100vw, 66vw" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold uppercase text-bone">{trade.label}</h3>
                  <span className="label text-subtle group-hover:text-brand-bright">View project →</span>
                </div>
                <p className="mt-1 max-w-lg text-sm text-muted">{trade.summary}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Live 3D */}
      <Section className="border-t border-line bg-ink-raised">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Drone & 3D scanning"
              title="Walk the site from anywhere."
              intro="This is a real scan, not a rendering. Owners, PMs and estimators can orbit, zoom and measure from a browser — no site visit, no software."
            />
            <ButtonLink href="/services/3d-scanning" variant="ghost" className="mt-8">
              How 3D scanning works <Arrow />
            </ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <SplatViewer />
          </div>
        </div>
      </Section>

      {/* One shoot day — and the social media position */}
      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="One shoot day"
              title="Everything from a single visit."
              intro="We plan the shot list around how you’ll use it — bids, recruiting, owner updates — so one day on site covers months of needs."
            />
            <div className="mt-10 border-l-2 border-brand bg-ink-raised p-6">
              <p className="label text-brand-bright">About social media</p>
              <p className="mt-3 leading-relaxed text-bone">
                We do run social — but only as an add-on to a photo or video package. We don’t sell standalone posting plans; your feed is only as good as the footage behind it.
              </p>
              <Link href="/services/social-media" className="label mt-4 inline-flex items-center gap-2 text-brand-bright">
                How the add-on works <Arrow />
              </Link>
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line lg:col-span-7">
            {SHOOT_DAY_DELIVERABLES.map((d, i) => (
              <li key={d.item} className="flex items-baseline gap-6 py-6">
                <span className="label w-8 shrink-0 text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className="block text-lg font-medium text-bone">{d.item}</span>
                  <span className="mt-1 block text-sm text-muted">{d.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Process */}
      <Section className="border-t border-line">
        <SectionHeading eyebrow="How it works" title="From walkthrough to download." />
        <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.step} className="bg-ink p-7">
              <p className="font-display text-4xl font-extrabold text-brand">{p.step}</p>
              <h3 className="mt-6 text-lg font-semibold text-bone">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
    </>
  );
}
