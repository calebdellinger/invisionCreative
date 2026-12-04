import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Container } from "@/components/ui/primitives";
import { PROCESS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a site visit or request a quote for construction photography, video, drone and 3D scanning.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Book a
            <br />
            site visit.
          </>
        }
        intro="Tell us about the project. We’ll reply within one business day with a shot list, questions about access and safety, and a quote."
      />

      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
            <MediaFrame slot="contact.side" sizes="(max-width: 1024px) 100vw, 33vw" />
            <div>
              <p className="label text-subtle">Prefer email?</p>
              <a href={`mailto:${SITE.email}`} className="mt-2 inline-block text-lg text-bone underline decoration-brand underline-offset-4 hover:text-brand-bright">
                {SITE.email}
              </a>
              {SITE.phone && <p className="mt-2 text-muted">{SITE.phone}</p>}
            </div>
            <div>
              <p className="label text-subtle">What happens next</p>
              <ol className="mt-4 space-y-4">
                {PROCESS.map((p) => (
                  <li key={p.step} className="flex gap-4">
                    <span className="label pt-0.5 text-brand-bright">{p.step}</span>
                    <span className="text-sm text-muted">
                      <span className="font-medium text-bone">{p.title}.</span> {p.body}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
