import { Container, Eyebrow } from "@/components/ui/primitives";

/** Plain, readable layout for policy pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="pb-24 pt-[calc(var(--header-height)+4rem)]">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="font-display mt-6 text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.95] text-bone">{title}</h1>
      <p className="label mt-4 text-subtle">Last updated {updated}</p>
      <div className="mt-12 max-w-3xl space-y-6 leading-relaxed text-muted [&_h2]:mt-12 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-bone [&_a]:text-brand-bright [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </Container>
  );
}
