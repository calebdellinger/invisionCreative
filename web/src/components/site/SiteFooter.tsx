import Link from "next/link";
import { NAV, SERVICES, SITE } from "@/data/site";
import { Container } from "@/components/ui/primitives";
import { BrandLogo } from "@/components/ui/BrandLogo";

const SOCIAL_LABELS: Record<keyof typeof SITE.social, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  vimeo: "Vimeo",
};

export function SiteFooter() {
  const socials = (Object.keys(SITE.social) as (keyof typeof SITE.social)[]).filter((k) => SITE.social[k]);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo alt="Invision Creative" className="h-10 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Photo, video, drone and 3D capture for construction — and the AI that puts it to work. Serving the {SITE.region}.
            </p>
            <a href={`mailto:${SITE.email}`} className="mt-6 inline-block text-bone underline decoration-brand underline-offset-4 hover:text-brand-bright">
              {SITE.email}
            </a>
            {SITE.phone && <p className="mt-2 text-sm text-muted">{SITE.phone}</p>}
          </div>

          <div className="md:col-span-2">
            <p className="label text-subtle">Site</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-muted hover:text-bone">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/portal" className="text-muted hover:text-bone">
                  Client login
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-subtle">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-muted hover:text-bone">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/social-media" className="text-muted hover:text-bone">
                  Social add-on
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label text-subtle">Sister agency</p>
            <a
              href={SITE.marketingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 block border border-line p-4 transition-colors hover:border-partner/60"
            >
              <span className="block text-sm font-semibold text-bone">Invision Marketing ↗</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">
                Websites, SEO and paid campaigns that put your media to work.
              </span>
              <span className="mt-3 block h-px w-10 bg-partner transition-all group-hover:w-16" />
            </a>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-4 text-sm">
                {socials.map((k) => (
                  <li key={k}>
                    <a href={SITE.social[k]} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-bone">
                      {SOCIAL_LABELS[k]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Invision Creative. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-bone">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-bone">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
